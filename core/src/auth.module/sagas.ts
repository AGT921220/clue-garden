import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, race, take } from 'redux-saga/effects';

import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LoadingCreators } from '../loading.module';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';

function* loginWithEmailAndPassword(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, password } } = yield take(AuthTypes.REQUEST_AUTH_EMAIL_PASSWORD);

    yield put(LoadingCreators.startLoading());

    try {
      const credential = yield call(
        rsf.auth.signInWithEmailAndPassword, email, password,
      );

      if (!credential.user) {
        continue;
      }

      yield put(AuthCreators.authSuccess({ uid: credential.user.uid }));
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
      const userCredential: firebase.auth.UserCredential = yield call(rsf.auth.signInWithCredential, credential);

      if (!userCredential.user) {
        continue;
      }

      yield put(AuthCreators.authSuccess({ uid: userCredential.user.uid }));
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

function* delegateToTabNavigatorOnLogin(): SagaIterator {
  const { navigate } = yield getContext('navigation');

  while (yield take(AuthTypes.AUTH_SUCCESS)) {
    yield call(navigate, 'App');
  }
}

function* delegateToTabNavigatorOnLogout(): SagaIterator {
  const { navigate } = yield getContext('navigation');

  while (yield take(AuthTypes.LOGOUT)) {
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
  delegateToTabNavigatorOnLogin,
  delegateToTabNavigatorOnLogout,
  loginWithEmailAndPassword,
  loginWithProvider(firebase.auth.FacebookAuthProvider, AuthTypes.REQUEST_AUTH_FACEBOOK),
  loginWithProvider(firebase.auth.GoogleAuthProvider, AuthTypes.REQUEST_AUTH_GOOGLE),
  requestPasswordRecovery,
];
