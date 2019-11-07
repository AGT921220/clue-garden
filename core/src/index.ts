import { combineReducers } from 'redux';
import { SagaIterator } from 'redux-saga';
import { all, take } from 'redux-saga/effects';

import { reducer as auth, sagas as authSagas } from './auth.module';
import { reducer as error } from './error.module';
import { reducer as loading } from './loading.module';
import { forkList } from './utils';

export { Creators as AuthCreators, selectors as authSelectors } from './auth.module';
export { AppError, Creators as ErrorCreators, selectors as errorSelectors } from './error.module';
export { Creators as LoadingCreators, selectors as loadingSelectors } from './loading.module';

export * from './typings';

export const rootReducer = combineReducers({
  auth,
  error,
  loading,
});

export function* rootSaga(): SagaIterator {
  yield take('INIT');
  yield all([
    ...forkList(authSagas),
  ]);
}
