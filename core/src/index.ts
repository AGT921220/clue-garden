import { combineReducers } from 'redux';
import { SagaIterator } from 'redux-saga';

import { reducer as error } from './error.module';
import { reducer as loading } from './loading.module';

export { AppError, Creators as ErrorCreators, selectors as errorSelectors } from './error.module';
export { Creators as LoadingCreators, selectors as loadingSelectors } from './loading.module';

export * from './typings';

export const rootReducer = combineReducers({
  error,
  loading,
});

export function* rootSaga(): SagaIterator {
  
}
