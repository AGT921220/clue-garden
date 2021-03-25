import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { User } from '../models/User';
import { Creators as NotificationsCreators, Types as NotificationsTypes } from './reducer';

function* setupNotifications(): SagaIterator {
  const { registerForPushNotifications } = yield getContext('notifications');

  while (true) {
    const { payload: { hour } } = yield take(NotificationsTypes.REQUEST_PERMISSION);

    const token = yield call(registerForPushNotifications);

    if (token) {
      yield put(NotificationsCreators.grantPermission({ token, hour }));
    }

    yield put(NotificationsCreators.unblockPermissions());
  }
}

function* grantNotifications(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { token, hour } } = yield take(NotificationsTypes.GRANT_PERMISSION);
    const currentUser: User = yield select(authSelectors.selectActiveUser);
    const batch = yield call(calculateDailyNotificationBatch, hour);

    yield call(
      rsf.firestore.updateDocument,
      `users/${currentUser.id}`,
      { token, batch },
    );

    yield put(NotificationsCreators.unblockPermissions());
  }
}

function* calculateDailyNotificationBatch(hour: number): SagaIterator {
  const diffWithUTC = new Date().getTimezoneOffset();
  const offset = hour + diffWithUTC / 60;
  return offset > 0 ? offset : 23 - offset;
}

function* revokeNotifications(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(NotificationsTypes.REVOKE_PERMISSION)) {
    const currentUser: User = yield select(authSelectors.selectActiveUser);

    yield call(
      rsf.firestore.updateDocument,
      `users/${currentUser.id}`,
      {
        token: firebase.firestore.FieldValue.delete(),
        batch: firebase.firestore.FieldValue.delete(),
      },
    );

    yield put(NotificationsCreators.unblockPermissions());
  }
}

export const sagas = [
  setupNotifications,
  grantNotifications,
  revokeNotifications,
];
