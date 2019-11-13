import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, race, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { User } from '../models/User';
import { Creators as RoutingCreators } from '../routing.module';
import { Types as FeedbackTypes } from './reducer';

import 'firebase/firestore';

function* sendFeedback(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { id } } = yield take(FeedbackTypes.PREPARE_FEEDBACK);
    const user: User = yield select(authSelectors.selectActiveUser);

    const { send, cancel } = yield race({
      send: take(FeedbackTypes.SEND_FEEDBACK),
      cancel: take(FeedbackTypes.CANCEL_FEEDBACK),
    });

    if (cancel) {
      yield put(RoutingCreators.navigate({ route: 'Progress' }));
      continue;
    }

    const { body } = send.payload;

    yield call(
      rsf.firestore.addDocument,
      `challenges/${id}/feedback`,
      { authorId: user.id, body },
    );
  }
}

export const sagas = [
  sendFeedback,
];
