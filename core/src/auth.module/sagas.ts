import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, race, take } from 'redux-saga/effects';

import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LoadingCreators } from '../loading.module';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';

function* syncUser(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const channel = yield call(rsf.auth.channel);

  while (true) {
    const { error, user }: { error: any, user: firebase.User } = yield take(channel);

    if (error) {
      continue;
    }

    if (user) {
      yield put(AuthCreators.syncUser(user));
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
      yield call(rsf.auth.signInWithCredential, credential);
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
  const { navigate } = yield getContext('navigation');

  while (yield take(AuthTypes.AUTH_SUCCESS)) {
    yield call(navigate, 'App');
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
  const { navigate } = yield getContext('navigation');

  while (yield take(AuthTypes.LOGOUT_SUCCESS)) {
    yield call(navigate, 'Auth');
  }
}

function* requestPasswordRecovery(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const { goBack, navigate } = yield getContext('navigation');

  while (yield take(AuthTypes.REQUEST_RESET_PASS)) {
    yield call(navigate, 'ForgotPassword');

    while (true) {
      const { reset, cancel } = yield race({
        reset: take(AuthTypes.PROVIDE_RESET_EMAIL),
        cancel: take(AuthTypes.CANCEL_RESET),
      });

      if (cancel) {
        yield call(goBack);
        break;
      }

      const { payload: { email, url } } = reset;

      try {
        yield put(LoadingCreators.startLoading());
        yield call(rsf.auth.sendPasswordResetEmail, email, { url });

        yield call(goBack);
      } catch (err) {
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      } finally {
        yield put(LoadingCreators.finishLoading());
      }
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
  requestPasswordRecovery,
];
