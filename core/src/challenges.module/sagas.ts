import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import flatten from 'lodash/flatten';
import groupBy from 'lodash/groupBy';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, select, take } from 'redux-saga/effects';

import { Creators as AuthCreators, selectors as authSelectors } from '../auth.module';
import { Creators as FeedbackCreators } from '../feedback.module';
import { Creators as LevelCreators, selectors as levelSelectors } from '../level.module';
import { Challenge } from '../models/Challenge';
import { User } from '../models/User';
import { Creators as ProgressCreators, selectors as progressSelectors } from '../progress.module';
import { Creators as RoutingCreators } from '../routing.module';
import { Creators as ChallengesCreators, Types as ChallengesTypes } from './reducer';
import { selectors as challengeSelectors } from './selectors';

import 'firebase/firestore';

function* syncChallenges(): SagaIterator {
  const api = yield getContext('apiClient');

  while (true) {
    const { payload } = yield take(ChallengesTypes.REQUEST_SYNC_CHALLENGES);
    const forceUpdate: boolean = payload ? payload.force : false;
    const levelMismatch: boolean = yield call(isLevelMismatch);

    if (forceUpdate || levelMismatch) {
      try {
        const currentLevel: number = yield select(levelSelectors.selectCurrentLevel);

        const {data} = yield call(api.getChallenges, currentLevel);
        // yield put(ChallengesCreators.requestSyncChallenges());
        yield call(storeChallengesAndLevelInfo, data[0],  data[0]);
      } catch(error) {
        console.log({error});
        yield put({type: 'ERROR_SYNC_CHALLENGES'});
        // Do nothing for now.
      }
    }
  }
}

function* isLevelMismatch(): SagaIterator {
  const currentLevel: number = yield select(levelSelectors.selectCurrentLevel);
  const challengeLevel: number = yield select(challengeSelectors.selectLevel);

  return currentLevel !== challengeLevel;
}

function* startChallenge(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload } = yield take(ChallengesTypes.REQUEST_START_CHALLENGE);

    yield put(ChallengesCreators.startChallenge(payload));
    yield put(RoutingCreators.resetStack({ route: 'Challenge' }));

    const user: User = yield select(authSelectors.selectActiveUser);
    yield call(
      rsf.firestore.updateDocument,
      `users/${user.id}`,
      {
        lastCompletedChallengeDate: new Date(),
        active: payload.id,
      },
    );
  }
}

function* cancelChallenge(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    yield take(ChallengesTypes.REQUEST_CANCEL_CHALLENGE);

    yield put(ChallengesCreators.cancelChallenge());
    yield put(RoutingCreators.resetStack({ route: 'Home' }));

    const user: User = yield select(authSelectors.selectActiveUser);
    yield call(
      rsf.firestore.updateDocument,
      `users/${user.id}`,
      { active: firebase.firestore.FieldValue.delete(), lastCompletedChallengeDate: null },
    );

    yield put(ChallengesCreators.changeCurrentChallenge());
  }
}

function* finishChallenge(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');

  while (yield take(ChallengesTypes.REQUEST_FINISH_CHALLENGE)) {
    const activeChallenge: Challenge = yield select(challengeSelectors.selectActiveChallenge);
    const level: number = yield select(levelSelectors.selectCurrentLevel);
    const { levelUp, noMoreLevels, withPlan } = yield call(shouldLevelUp, level);

    console.log("===========================");
    console.log("Calling: finishChallenge();");
    console.log("===========================");
    console.log("levelUp", levelUp);
    console.log("noMoreLevels", noMoreLevels);
    console.log("withPlan", withPlan);
    console.log("===========================");
    
    if (activeChallenge || levelUp) {

      if(activeChallenge) {
        const { id, topic } = activeChallenge;

        if (levelUp && withPlan) {
          console.log("with plan and level-up");
          yield put(ProgressCreators.clearProgress());
        } else {
          console.log("with plan and levelup - else");
          yield put(ProgressCreators.updateProgress({ id, topic }));
  
          if (noMoreLevels) {
            console.log("no more levels");
            yield put(AuthCreators.allLevelsCompleted());
          }
        }
  
        yield put(ChallengesCreators.finishChallenge({ topic }));
        yield put(FeedbackCreators.prepareFeedback({ id }));
        yield put(RoutingCreators.navigate({ route: 'Feedback', params: { levelUp, noMoreLevels, withPlan } }));
      }
      else {
          if (levelUp && withPlan) {
            console.log("with plan and levelup 2");
            yield put(ProgressCreators.clearProgress());
          } 
          yield put(RoutingCreators.navigate({ route: 'WelcomeLevel' }));
      }

      const user: User = yield select(authSelectors.selectActiveUser);

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        {
          active: firebase.firestore.FieldValue.delete(),
          ...(
            (levelUp && withPlan) ?
              {
                level: firebase.firestore.FieldValue.increment(1),
                progress: {},
              } :
              {
                [`progress.${topic}.completedCount`]: firebase.firestore.FieldValue.increment(1),
                [`progress.${topic}.lastCompletedChallengeId`]: id,
              }
          ),
        },
      );
      yield call(ga.logEvent, 'challenge_completed');
    }
  }
}

function* changeCurrentChallenge(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(ChallengesTypes.CHANGE_CURRENT_CHALLENGE)) {
    const date = new Date();
    const timestamp = firebase.firestore.Timestamp.fromDate(date);
    yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp }));

    const user: User = yield select(authSelectors.selectActiveUser);
    yield call(
      rsf.firestore.updateDocument,
      `users/${user.id}`,
      { changedCurrentChallengeAt: date },
    );
  }
}

function* shouldLevelUp(level: number): SagaIterator<{ levelUp: boolean, noMoreLevels: boolean, withPlan: boolean, withTrial: boolean }> {
  const { done, total } = yield select(progressSelectors.selectProgress);

  const user: User = yield select(authSelectors.selectActiveUser);
  const withPlan = user.withPlan;
  const withTrial = user.withTrial;

  const remainingChallanges = total - done;

  if ((remainingChallanges === 1 || remainingChallanges === 0) && level < 18) {
    const api = yield getContext('apiClient');
    const {data} = yield call(api.getChallenges, level + 1);
    const prev_data = yield call(api.getChallenges, level );
    const {challenges} = data[0];

    if (challenges.length > 0) {
      if (withPlan) {
        yield put(LevelCreators.levelUp());
        yield call(storeChallengesAndLevelInfo, data[0], prev_data.data[0]);
      }
      return { levelUp: true, noMoreLevels: false, withPlan, withTrial };
    } else {
      return { levelUp: false, noMoreLevels: true, withPlan, withTrial };
    }
  }


  return { levelUp: false, noMoreLevels: false, withPlan, withTrial };
}

function* storeChallengesAndLevelInfo(data: any, data_prev: any): SagaIterator {
  const prev_level = data_prev.level;
  const {challenges, level} = data;
  const groupedChallenges = groupBy(challenges, 'topic');
  const parsedChallenges = flatten(Object.keys(groupedChallenges).map((topic: string) => {
    const parsed = groupedChallenges[topic].map((c: Challenge, index) => ({
      ...c,
      id: `${c.topic}-${index}`,
      previous: index ? `${c.topic}-${index - 1}` : '',
      level: level.id,
      topic: c.topic.toLowerCase(),
    }) as Challenge);
    return parsed;
  }));

  yield put(ChallengesCreators.syncChallenges({
    challenges: parsedChallenges,
    level: level.id,
  }));
  yield put(LevelCreators.syncLevel({level: level.id, description: level.description,  prev_description: prev_level.description}));
}

export const sagas = [
  syncChallenges,
  startChallenge,
  finishChallenge,
  cancelChallenge,
  changeCurrentChallenge,
];
