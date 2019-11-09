import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { Creators as LoadingCreators } from '../loading.module';
import { Challenge } from '../models/Challenge';
import { Creators as ChallengesCreators, Types as ChallengesTypes } from './reducer';
import { selectors as challengeSelectors } from './selectors';

import 'firebase/firestore';

function* syncChallenges(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ref = firebase.firestore().collection('challenges');

  while (true) {
    const { payload } = yield take(ChallengesTypes.REQUEST_SYNC_CHALLENGES);
    const forceUpdate: boolean = payload ? payload.force : false;
    const levelMismatch: boolean = yield call(isLevelMismatch);

    if (forceUpdate || levelMismatch) {
      try {
        yield put(LoadingCreators.startLoading());
        const currentLevel: number = yield select(authSelectors.selectActiveUserLevel);

        const snap: firebase.firestore.QuerySnapshot = yield call(
          rsf.firestore.getCollection,
          ref.where('level', '==', currentLevel) as firebase.firestore.CollectionReference,
        );

        yield put(ChallengesCreators.syncChallenges({
          challenges: snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Challenge)),
          level: currentLevel,
        }));
      } catch {
        // Do nothing for now.
      } finally {
        yield put(LoadingCreators.finishLoading());
      }
    }
  }
}

function* isLevelMismatch(): SagaIterator {
  const currentLevel: number = yield select(authSelectors.selectActiveUserLevel);
  const challengeLevel: number = yield select(challengeSelectors.selectLevel);

  return currentLevel !== challengeLevel;
}

export const sagas = [
  syncChallenges,
];
