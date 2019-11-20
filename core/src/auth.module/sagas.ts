import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, delay, getContext, put, select, take } from 'redux-saga/effects';

import { Creators as ChallengesCreators, selectors as challengesSelectors } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LevelCreators } from '../level.module';
import { Creators as LoadingCreators } from '../loading.module';
import { Challenge } from '../models/Challenge';
import { User } from '../models/User';
import { Creators as NotificationsCreators, Types as NotificationsTypes } from '../notifications.module';
import { Creators as ProgressCreators } from '../progress.module';
import { Creators as RoutingCreators } from '../routing.module';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';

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

        const { activeChallenge, progress, level, token, ...userInfo } = snap.data()!;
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

    const activeChallenge: Challenge = yield select(challengesSelectors.selectActiveChallenge);
    if (activeChallenge) {
      yield put(RoutingCreators.navigate({ route: 'Challenge' }));
    } else {
      yield put(RoutingCreators.navigate({ route: 'App' }));
    }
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
    const { payload: { email, password, ...payload } } = yield take(AuthTypes.REQUEST_SIGNUP);
    try {
      yield put(LoadingCreators.startLoading());
      const { user }: { user: firebase.User } = yield call(rsf.auth.createUserWithEmailAndPassword, email, password);
      yield call([user, user.updateProfile], { displayName: payload.displayName });

      yield call(
        rsf.firestore.setDocument,
        `users/${user.uid}`,
        {
          birthdate: payload.birthdate,
          interest: payload.interest,
          level: 1,
          progress: {},
          settings: { notifications: false },
        },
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
];
