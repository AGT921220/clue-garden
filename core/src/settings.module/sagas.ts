import { SagaIterator, Task } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, cancel, delay, fork, getContext, put, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { User } from '../models/User';
import { Creators as NotificationsCreators, selectors as notificationsSelectors, Types as NotificationsTypes } from '../notifications.module';
import { Creators as SettingsCreators, SettingsState, Types as SettingsTypes } from './reducer';

function* updateSettings(): SagaIterator {
  let task: Task | null = null;

  while (true) {
    const { payload } = yield take(SettingsTypes.REQUEST_UPDATE_SETTINGS);
    yield put(SettingsCreators.updateSettings(payload));
    yield call(updateNotifications, payload);

    if (task) {
      yield cancel(task);
    }

    task = yield fork(syncSettings, payload);
  }
}

function* syncSettings(payload: Partial<SettingsState>): SagaIterator {
  yield delay(1000);

  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const user: User = yield select(authSelectors.selectActiveUser);
  const diff: any = {};

  Object.keys(payload)
    .forEach(key => {
      diff[`settings.${key}`] = payload[key as keyof SettingsState];
    });

  yield call(
    rsf.firestore.updateDocument,
    `users/${user.id}`,
    diff,
  );
}

function* updateNotifications(payload: Partial<SettingsState>): SagaIterator {
  let notificationsActive = yield select(notificationsSelectors.selectNotificationsActive);

  if ((payload.notifications === undefined && notificationsActive) || payload.notifications) {
    yield put(NotificationsCreators.requestPermission({ hour: payload.hour || 9 }));
    yield take(NotificationsTypes.UNBLOCK_PERMISSIONS);

    notificationsActive = yield select(notificationsSelectors.selectNotificationsActive);
    if (!notificationsActive) {
      yield put(SettingsCreators.requestUpdateSettings({ notifications: false }));
    }
  } else {
    yield put(NotificationsCreators.revokePermission());
  }
}

export const sagas = [
  updateSettings,
];
