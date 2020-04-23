import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  SYNC_LEVEL: string;
  LEVEL_UP: string;
  RESET_LEVEL: string;
}

interface ActionCreators {
  syncLevel: (payload: { level: number }) => AppAction<{ level: number }>;
  levelUp: () => AppAction;
  resetLevel: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  syncLevel: ['payload'],
  levelUp: [],
  resetLevel: [],
});

export type LevelState = number;

export const reducer = createReducer<LevelState, any>(1, {
  [Types.SYNC_LEVEL]: (_, action: AppAction<{ level: number }>) => action.payload.level,
  [Types.LEVEL_UP]: state => state + 1,
  [Types.RESET_LEVEL]: () => 1,
});
