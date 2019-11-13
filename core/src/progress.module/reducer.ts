import { createActions, createReducer } from 'reduxsauce';
import { Progress } from '../models/Progress';
import { AppAction } from '../typings';

interface SyncProgressPayload {
  [key: string]: Progress;
}

interface UpdateProgressPayload {
  id: string;
  topic: string;
}

interface ActionTypes {
  CLEAR_PROGRESS: string;
  SYNC_PROGRESS: string;
  REQUEST_UPDATE_PROGRESS: string;
  UPDATE_PROGRESS: string;
  UPDATE_PROGRESS_SUCCESS: string;
}

interface ActionCreators {
  clearProgress: () => AppAction;
  syncProgress: (payload: SyncProgressPayload) => AppAction<SyncProgressPayload>;
  requestUpdateProgress: () => AppAction;
  updateProgress: (payload: UpdateProgressPayload) => AppAction<UpdateProgressPayload>;
  updateProgressSuccess: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  clearProgress: [],
  syncProgress: ['payload'],
  requestUpdateProgress: [],
  updateProgress: ['payload'],
  updateProgressSuccess: [],
});

export interface ProgressState {
  [key: string]: Progress;
}

export const reducer = createReducer<ProgressState, any>({}, {
  [Types.CLEAR_PROGRESS]: () => ({}),
  [Types.SYNC_PROGRESS]: (state, action: AppAction<SyncProgressPayload>) =>
    ({ ...state, ...action.payload }),
  [Types.UPDATE_PROGRESS]: (state, action: AppAction<UpdateProgressPayload>) =>
    ({
      ...state,
      [action.payload.topic]: {
        completedCount: (state[action.payload.topic] || { completedCount: 0 }).completedCount + 1,
        lastCompletedChallengeId: action.payload.id,
      },
    }),
});
