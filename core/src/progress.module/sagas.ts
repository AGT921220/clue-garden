import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { Creators as ChallengesCreators } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LevelCreators } from '../level.module';
import { User } from '../models/User';
import { Creators as ProgressCreators, Types as ProgressTypes } from './reducer';

import 'firebase/firestore';

function* startOver(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(ProgressTypes.START_OVER)) {
    try {
      const user: User = yield select(authSelectors.selectActiveUser);

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        {
          level: 1,
          progress: {},
        },
      );
      yield put(ProgressCreators.clearProgress());
      yield put(LevelCreators.resetLevel());
      yield put(ChallengesCreators.requestSyncChallenges({ force: true }));
    } catch (e) {
      // yield put(ErrorCreators.error(new AppError(e.message)));
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    }
  }
}

export const sagas = [
  startOver,
];
