import { createActions, createReducer } from 'reduxsauce';
import { AppAction, AppErrorAction } from '../typings';
import { AppError } from './app-error';

interface ActionTypes {
  ERROR: string;
  HIDE_ERROR: string;
}

interface ActionCreators {
  error: (e: AppError) => AppErrorAction;
  hideError: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  error: ['error'],
  hideError: [],
});

export interface ErrorState {
  error?: AppError;
}

export const reducer = createReducer<ErrorState, any>({}, {
  [Types.ERROR]: (_, action: AppErrorAction) => ({ error: action.error }),
  [Types.HIDE_ERROR]: () => ({}),
});
