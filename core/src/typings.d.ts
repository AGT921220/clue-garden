import { Action } from 'redux';

import { AuthState } from './auth.module';
import { AppError, ErrorState } from './error.module';
import { LoadingState } from './loading.module';

export interface AppAction<TPayload = undefined> extends Action<string> {
  payload: TPayload;
}

export interface AppErrorAction extends Action<'ERROR'> {
  error: AppError;
}

export interface AppState {
  auth: AuthState
  error: ErrorState;
  loading: LoadingState;
}
