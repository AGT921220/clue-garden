import * as firebase from 'firebase';
import pickBy from 'lodash/pickBy';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, delay, getContext, put, select, take } from 'redux-saga/effects';

import { Creators as ChallengesCreators } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LevelCreators } from '../level.module';
import { Creators as LoadingCreators } from '../loading.module';
import { User } from '../models/User';
import { Creators as NotificationsCreators, Types as NotificationsTypes } from '../notifications.module';
import { Creators as ProgressCreators } from '../progress.module';
import { Creators as RoutingCreators } from '../routing.module';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';
import { selectors as authSelectors } from './selectors';

function* syncUser(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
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

        const { activeChallenge, progress, changedCurrentChallengeAt, level, token, ...userInfo } = snap.data()!;
        yield put(AuthCreators.syncUser({
          ...userInfo,
          id: user.uid,
          displayName: user.displayName!,
          email: user.email!,
        } as User));

        if (activeChallenge) {
          yield put(ChallengesCreators.requestStartChallenge({ id: activeChallenge }));
        }

        yield put(LevelCreators.syncLevel({ level }));
        yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp: changedCurrentChallengeAt }));
        yield put(ProgressCreators.syncProgress(progress));
        yield put(AuthCreators.authSuccess());
      } catch {
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      } finally {
        yield put(LoadingCreators.finishLoading());
      }
    } else {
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
            progress: {},
            settings: { notifications: false },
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

  while (yield take(AuthTypes.REQUEST_LOGOUT)) {
    try {
      yield put(LoadingCreators.startLoading());
      yield put(NotificationsCreators.revokePermission());
      yield take(NotificationsTypes.UNBLOCK_PERMISSIONS);
      yield call(rsf.auth.signOut);
    } catch {
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong...')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* afterLogout(): SagaIterator {
  while (yield take(AuthTypes.LOGOUT_SUCCESS)) {
    yield put(RoutingCreators.navigate({ route: 'Auth' }));
  }
}

function* passwordRecovery(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, url } } = yield take(AuthTypes.REQUEST_RESET_PASS);

    try {
      yield put(LoadingCreators.startLoading());
      yield call(rsf.auth.sendPasswordResetEmail, email, { url });

      yield put(RoutingCreators.goBack());
    } catch {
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
          progress: {},
          settings: { notifications: false },
        }),
        {},
      );

      yield put(AuthCreators.signupSuccess());
    } catch {
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* editProfile(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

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

export const sagas = [
  syncUser,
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
];
