import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  START_LOADING: string;
  FINISH_LOADING: string;
}

interface ActionCreators {
  startLoading: () => AppAction;
  finishLoading: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  startLoading: [],
  finishLoading: [],
});

export interface LoadingState {
  loading: boolean;
}

export const reducer = createReducer<LoadingState, any>({ loading: false }, {
  [Types.START_LOADING]: () => ({ loading: true }),
  [Types.FINISH_LOADING]: () => ({ loading: false }),
});
