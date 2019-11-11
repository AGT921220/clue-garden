import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, delay, getContext, put, take } from 'redux-saga/effects';

import { Creators as ChallengesCreators } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LoadingCreators } from '../loading.module';
import { User } from '../models/User';
import { Creators as RoutingCreators } from '../routing.module';
import { FacebookUser } from './FacebookUser';
import { GoogleUser } from './GoogleUser';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';

function* syncUser(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const channel = yield call(rsf.auth.channel);

  while (true) {
    const { error, user } = yield take(channel);

    if (error) {
      continue;
    }

    if (user) {
      let snap: firebase.firestore.DocumentSnapshot = yield call(rsf.firestore.getDocument, `users/${user.uid}`);

      while (!snap.exists) {
        yield delay(300);
        snap = yield call(rsf.firestore.getDocument, `users/${user.uid}`);
      }

      yield put(AuthCreators.syncUser({ ...(snap.data() as User), id: user.uid }));
      yield put(AuthCreators.authSuccess());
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
      const { isNewUser, profile, providerId } = additionalUserInfo;

      if (isNewUser) {
        let userInfo: Partial<User> = {};

        switch (providerId) {
          case 'facebook.com':
            userInfo = yield call(getFacebookUserInfo, profile);
            break;
          case 'google.com':
            userInfo = yield call(getGoogleUserInfo, profile);
            break;
        }

        yield call(rsf.firestore.setDocument, `users/${user.uid}`, userInfo, { merge: true });
      }
    } catch (err) {
    if (err.code === 'auth/account-exists-with-different-credential') {
      yield put(
        ErrorCreators.error(
          new AppError(
            'The email associated with your account is already in use. Did you forget your password?')));
    } else {
      console.log(err);
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    }
  } finally {
    yield put(LoadingCreators.finishLoading());
  }
}
};

function* getGoogleUserInfo(profile: GoogleUser): SagaIterator {
  return {
    firstName: profile.given_name,
    lastName: profile.family_name,
    email: profile.email,
    level: 1,
    lastCompletedChallenges: {},
    progress: {},
  };
}

function* getFacebookUserInfo(profile: FacebookUser): SagaIterator {
  return {
    firstName: profile.first_name,
    lastName: profile.last_name,
    email: profile.email,
    level: 1,
    lastCompletedChallenges: {},
    progress: {},
  };
}

function* afterLogin(): SagaIterator {
  while (yield take(AuthTypes.AUTH_SUCCESS)) {
    yield put(ChallengesCreators.requestSyncChallenges());
    yield put(RoutingCreators.navigate({ route: 'Home' }));
  }
}

function* logout(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(AuthTypes.REQUEST_LOGOUT)) {
    try {
      yield put(LoadingCreators.startLoading());
      yield call(rsf.auth.signOut);
    } catch (err) {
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
    } catch (err) {
      console.log(err);
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* requestSignup(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, password, passwordRepeat, ...payload } } = yield take(AuthTypes.REQUEST_SIGNUP);
    try {
      yield put(LoadingCreators.startLoading());
      const { user } = yield call(rsf.auth.createUserWithEmailAndPassword, email, password);

      yield call(
        rsf.firestore.setDocument,
        `users/${user.uid}`,
        { ...payload, email, level: 1, lastCompletedChallenges: {}, progress: {} },
        {},
      );
    } catch (err) {
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

export const sagas = [
  requestSignup,
  syncUser,
  loginWithEmailAndPassword,
  loginWithProvider(firebase.auth.FacebookAuthProvider, AuthTypes.REQUEST_AUTH_FACEBOOK),
  loginWithProvider(firebase.auth.GoogleAuthProvider, AuthTypes.REQUEST_AUTH_GOOGLE),
  afterLogin,
  logout,
  afterLogout,
  passwordRecovery,
];
