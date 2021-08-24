import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  SYNC_LEVEL: string;
  LEVEL_UP: string;
  RESET_LEVEL: string;
}

interface ActionCreators {
  syncLevel: (payload: SyncLevelPayload) => AppAction<SyncLevelPayload>;
  levelUp: () => AppAction;
  resetLevel: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  syncLevel: ['payload'],
  levelUp: [],
  resetLevel: [],
});

export interface LevelState {
  level: number;
  description?: string[];
  prev_description?: string[];
}

const initialState = {
  level: 1,
  description: [],
  prev_description: [],
};

interface SyncLevelPayload {
  level: number;
  description?: string[];
  prev_description?: string[];
}

export const reducer = createReducer<LevelState, any>(initialState, {
  [Types.SYNC_LEVEL]: (state, action: AppAction<SyncLevelPayload>) => {
    return ({...state, ...action.payload});
  },
  [Types.LEVEL_UP]: state => ({...state, level: state.level + 1}),
  [Types.RESET_LEVEL]: () => ({...initialState}),
});
