import * as firebase from 'firebase';
import pickBy from 'lodash/pickBy';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, cancel, delay, fork, getContext, put, race, select, take, all, takeEvery } from 'redux-saga/effects';

import { Creators as ChallengesCreators, selectors as challengesSelectors } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LevelCreators, Types as LevelTypes } from '../level.module';
import { Creators as LoadingCreators } from '../loading.module';
import { User } from '../models/User';
import { Creators as NotificationsCreators, Types as NotificationsTypes } from '../notifications.module';
import { Creators as ProgressCreators } from '../progress.module';
import { Creators as RoutingCreators } from '../routing.module';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';
import { selectors as authSelectors } from './selectors';

function* syncUserData(): SagaIterator {
  while (true) {
    const { payload }: { payload: firebase.firestore.DocumentSnapshot} = yield take(AuthTypes.RECEIVE_SYNC_USER_DATA);
    const { active, progress, changedCurrentChallengeAt, level, token, ...userInfo }: any = payload.data();

    yield put(AuthCreators.syncUser({
      ...userInfo,
    } as User));

    if (active) {
      yield put(ChallengesCreators.startChallenge({ id: active }));
    } else {
      const challenge = yield select(challengesSelectors.selectActiveChallenge);
      if (challenge) {
        yield put(ChallengesCreators.cancelChallenge());
      }
    }

    yield put(LevelCreators.syncLevel({ level }));
    yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp: changedCurrentChallengeAt }));
    yield put(ProgressCreators.syncProgress(progress));
  }
}

function* startSyncUserData(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(AuthTypes.START_SYNC_USER_DATA)) {
    const user: User = yield select(authSelectors.selectActiveUser);
    const syncDocumentTask = yield fork(
      rsf.firestore.syncDocument,
      `users/${user.id}`,
      {
        successActionCreator: AuthCreators.receiveSyncUserData,
      },
    );

    yield race({
      logout: take(AuthTypes.REQUEST_LOGOUT),
      cancel: take(AuthTypes.CANCEL_SYNC_USER_DATA),
    });

    yield cancel(syncDocumentTask);
  }
}

function* syncUserIos(): SagaIterator {
  const Platform = yield getContext('platformSelector');
  if (Platform.OS !== 'ios') { return; }

  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');
  const channel = yield call(rsf.auth.channel);

  while (true) {
    const { error, user }: { error: any; user: firebase.User } = yield take(channel);
    if (error) {
      continue;
    }

    if (user) {
      try {
        yield put(LoadingCreators.startLoading());
        let snap: firebase.firestore.DocumentSnapshot = yield call(
          rsf.firestore.getDocument,
          `users/${user.uid}`,
        );

        while (!snap.exists) {
          yield delay(100);
          snap = yield call(rsf.firestore.getDocument, `users/${user.uid}`);
        }
        const { active, progress, changedCurrentChallengeAt, level, token, ...userInfo } = snap.data()!;

        yield put(AuthCreators.syncUser({
          ...userInfo,
          id: user.uid,
          displayName: user.displayName!,
          email: user.email!,
          providerId: user.providerData[0]?.providerId!,
        } as User));

        const LS = yield getContext('localStorage');
        const api = yield getContext('apiClient');
        const tokenResponse = yield call(api.getToken);

        yield LS.setSecureStorage({
          key: LS.STORE_KEY.SESSION_TOKEN,
          value: tokenResponse,
        });
        yield put(ChallengesCreators.requestSyncChallenges({ force: true }));

        yield race({
          syncLevel: take(LevelTypes.SYNC_LEVEL),
          error: take('ERROR_SYNC_CHALLENGES'),
        });

        if (active) {
          yield put(ChallengesCreators.startChallenge({ id: active }));
        }
        yield put(LevelCreators.syncLevel({ level }));
        yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp: changedCurrentChallengeAt }));
        yield put(ProgressCreators.syncProgress(progress));
        yield call(ga.setUserId, user.uid);
        yield call(ga.logEvent, 'authentication');
        const timestamp = new Date().getTime();
        yield call(ga.logEvent, 'session_start', {timestamp});
        yield put(AuthCreators.startSyncUserData());
        yield put(AuthCreators.authSuccess());
      } catch (e) {
        // yield put(ErrorCreators.error(new AppError(e.message)));
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      } finally {
        yield put(LoadingCreators.finishLoading());
      }
    } else {
      yield put(AuthCreators.cancelSyncUserData());
      yield put(AuthCreators.logoutSuccess());
    }
  }
}

function* syncUserAndroid(): SagaIterator {
  const Platform = yield getContext('platformSelector');
  if (Platform.OS !== 'android') { return; }
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');
  const channel = yield call(rsf.auth.channel);

  while (true) {
    const { error, user }: { error: any; user: firebase.User } = yield take(channel);
    if (error) {
      continue;
    }

    if (user) {
      try {
        if (Platform.OS === 'ios') {
          yield put(LoadingCreators.startLoading());
        }
        let snap: firebase.firestore.DocumentSnapshot = yield call(
          rsf.firestore.getDocument,
          `users/${user.uid}`,
        );

        while (!snap.exists) {
          yield delay(100);
          snap = yield call(rsf.firestore.getDocument, `users/${user.uid}`);
        }
        const { active, progress, changedCurrentChallengeAt, level, token, ...userInfo } = snap.data()!;

        yield put(AuthCreators.syncUser({
          ...userInfo,
          id: user.uid,
          displayName: user.displayName!,
          email: user.email!,
          providerId: user.providerData[0]?.providerId!,
        } as User));

        const LS = yield getContext('localStorage');
        const api = yield getContext('apiClient');
        const tokenResponse = yield call(api.getToken);

        yield LS.setSecureStorage({
          key: LS.STORE_KEY.SESSION_TOKEN,
          value: tokenResponse,
        });

        yield put(LevelCreators.syncLevel({ level }));
        yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp: changedCurrentChallengeAt }));
        yield put(ProgressCreators.syncProgress(progress));
        yield call(ga.setUserId, user.uid);
        yield call(ga.logEvent, 'authentication');
        const timestamp = new Date().getTime();
        yield call(ga.logEvent, 'session_start', {timestamp});

        yield put(AuthCreators.authSuccess());
        yield put(ChallengesCreators.requestSyncChallenges({ force: true }));
        if (active) {
          yield put(ChallengesCreators.startChallenge({ id: active }));
        }

        yield race({
          syncLevel: take(LevelTypes.SYNC_LEVEL),
          error: take('ERROR_SYNC_CHALLENGES'),
        });
        yield put(LoadingCreators.finishLoading());
        yield put(AuthCreators.startSyncUserData());
      } catch (e) {
        // yield put(ErrorCreators.error(new AppError(e.message)));
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      } finally {
        yield put(LoadingCreators.finishLoading());
      }
    } else {
      yield put(AuthCreators.cancelSyncUserData());
      yield put(AuthCreators.logoutSuccess());
    }
  }
}

function* loginWithEmailAndPassword(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, password } } = yield take(AuthTypes.REQUEST_AUTH_EMAIL_PASSWORD);

    yield put(LoadingCreators.startLoading());

    try {
      yield call(rsf.auth.signInWithEmailAndPassword, email, password);
    } catch (err) {
      if (err.code === 'auth/account-exists-with-different-credential') {
        yield put(
          ErrorCreators.error(
            new AppError(
              'The email associated with your Facebook account is already in use. Did you forget your password?')));
      } else {
        // yield put(ErrorCreators.error(new AppError(err.message)));
        yield put(ErrorCreators.error(new AppError('Wrong username or password')));
      }
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

const loginWithProvider = (provider: any, listen: string) => function*(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { token } } = yield take(listen);

    yield put(LoadingCreators.startLoading());

    try {
      const credential: firebase.auth.OAuthCredential = provider.credential(...token);
      const { user, additionalUserInfo } = yield call(rsf.auth.signInWithCredential, credential);
      const { isNewUser } = additionalUserInfo;

      if (isNewUser) {
        yield call(
          rsf.firestore.setDocument,
          `users/${user.uid}`,
          {
            level: 1,
            journalEntriesCount: 0,
            progress: {},
            settings: { notifications: true, hour: 10 },
          },
          {},
        );

        yield put(AuthCreators.signupSuccess());
      }
    } catch (err) {
      if (err.code === 'auth/account-exists-with-different-credential') {
        yield put(
          ErrorCreators.error(
            new AppError(
              'The email associated with your account is already in use. Did you forget your password?')));
      } else {
        // yield put(ErrorCreators.error(new AppError(err.message)));
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      }
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
};

function* afterLogin(): SagaIterator {
  while (yield take(AuthTypes.AUTH_SUCCESS)) {
    yield put(ChallengesCreators.requestSyncChallenges());
    yield put(RoutingCreators.navigate({ route: 'App' }));
  }
}

function* logout(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');

  while (yield take(AuthTypes.REQUEST_LOGOUT)) {
    try {
      yield put(LoadingCreators.startLoading());
      yield put(NotificationsCreators.revokePermission());

      const LS = yield getContext('localStorage');
      yield LS.removeSecureStorage({
        key: LS.STORE_KEY.SESSION_TOKEN,
      });

      yield take(NotificationsTypes.UNBLOCK_PERMISSIONS);
      yield call(rsf.auth.signOut);
      yield call(ga.setUserId, null);
    } catch (e) {
      // yield put(ErrorCreators.error(new AppError(e.message)));
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong...')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* afterLogout(): SagaIterator {
  while (yield take(AuthTypes.LOGOUT_SUCCESS)) {
    const ga = yield getContext('analytics');
    const timestamp = new Date().getTime();
    yield call(ga.logEvent, 'session_end', {timestamp});
    yield put(RoutingCreators.navigate({ route: 'Auth' }));
  }
}

function* passwordRecovery(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, url } } = yield take(AuthTypes.REQUEST_RESET_PASS);

    try {
      yield put(LoadingCreators.startLoading());
      yield call(rsf.auth.sendPasswordResetEmail, email, { url: 'https://cluegarden.com/' });

      yield put(RoutingCreators.goBack());
    } catch (e) {
      // yield put(ErrorCreators.error(new AppError(e.message)));
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* signup(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, password, passwordRepeat, ...payload } } = yield take(AuthTypes.REQUEST_SIGNUP);
    try {
      yield put(LoadingCreators.startLoading());
      const { user }: { user: firebase.User } = yield call(rsf.auth.createUserWithEmailAndPassword, email, password);
      yield call([user, user.updateProfile], { displayName: `${payload.firstName}/${payload.lastName}`.trim() });
      yield call(
        rsf.firestore.setDocument,
        `users/${user.uid}`,
        pickBy({
          birthdate: payload.birthdate,
          gender: payload.gender,
          country: payload.country,
          zipCode: payload.zipCode,
          level: 1,
          journalEntriesCount: 0,
          progress: {},
          settings: { notifications: true, hour: 10 },
        }),
        {},
      );

      yield put(AuthCreators.signupSuccess());
    } catch (e) {
      yield put(ErrorCreators.error(new AppError(e.message)));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* editProfile(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');

  while (true) {
    const {
      payload: { email, password, passwordRepeat, firstName, lastName, birthdate: birthDate, ...payload },
    } = yield take(AuthTypes.REQUEST_EDIT_PROFILE);
    try {
      yield put(LoadingCreators.startLoading());

      const user: User = yield select(authSelectors.selectActiveUser);

      if (user.email !== email) {
        yield call(rsf.auth.updateEmail, email);
      }

      const displayName = `${firstName}/${lastName}`.trim();

      if (user.displayName !== displayName) {
        yield call(rsf.auth.updateProfile, { displayName });
      }

      if (password) {
        yield call(rsf.auth.updatePassword, password);
      }

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        pickBy({ birthdate: birthDate || firebase.firestore.FieldValue.delete(), ...payload }, (v) => v !== undefined),
      );

      const birthdate = birthDate && firebase.firestore.Timestamp.fromDate(birthDate);

      yield put(AuthCreators.syncUser({
        ...user,
        email,
        displayName,
        birthdate,
        ...payload,
      } as User));

      yield put(AuthCreators.editProfileSuccess());
      yield call(ga.logEvent, 'edit_profile_success');
      yield put(RoutingCreators.goBack());
    } catch (error) {
      yield put(ErrorCreators.error(new AppError(`${error}`)));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* completeTutorial(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  while (yield take(AuthTypes.COMPLETE_TUTORIAL)) {
    try {
      yield put(LoadingCreators.startLoading());
      const user: User = yield select(authSelectors.selectActiveUser);

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        { completedTutorial: true },
      );
    } catch (error) {
      yield put(LoadingCreators.finishLoading());
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* allLevelsCompleted(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  while (yield take(AuthTypes.ALL_LEVELS_COMPLETED)) {
    try {
      yield put(LoadingCreators.startLoading());
      const user: User = yield select(authSelectors.selectActiveUser);

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        { allLevelsCompleted: true },
      );
    } catch (error) {
      yield put(LoadingCreators.finishLoading());
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* logActions(action: any) {
  console.log('--------------------------------')
  console.log({action})
  console.log('--------------------------------')
  yield;
}

function* sagaWatcher() {
  yield all([takeEvery('*', logActions)]);
}

export const sagas = [
  syncUserIos,
  syncUserAndroid,
  startSyncUserData,
  syncUserData,
  loginWithEmailAndPassword,
  loginWithProvider(firebase.auth.FacebookAuthProvider, AuthTypes.REQUEST_AUTH_FACEBOOK),
  loginWithProvider(firebase.auth.GoogleAuthProvider, AuthTypes.REQUEST_AUTH_GOOGLE),
  afterLogin,
  logout,
  afterLogout,
  passwordRecovery,
  signup,
  editProfile,
  completeTutorial,
  allLevelsCompleted,
  // sagaWatcher,
];
