import { createActions, createReducer } from 'reduxsauce';
import { Progress, ProgressList } from '../models/Progress';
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
  SET_CHANGED_CURRENT_CHALLENGE_AT: string;
  START_OVER: string;
}

interface ActionCreators {
  clearProgress: () => AppAction;
  syncProgress: (payload: SyncProgressPayload) => AppAction<SyncProgressPayload>;
  requestUpdateProgress: () => AppAction;
  updateProgress: (payload: UpdateProgressPayload) => AppAction<UpdateProgressPayload>;
  updateProgressSuccess: () => AppAction;
  setChangedCurrentChallengeAt: (payload: { timestamp: firebase.firestore.Timestamp}) => AppAction;
  startOver: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  clearProgress: [],
  syncProgress: ['payload'],
  requestUpdateProgress: [],
  updateProgress: ['payload'],
  updateProgressSuccess: [],
  setChangedCurrentChallengeAt: ['payload'],
  startOver: [],
});

export interface ProgressState {
  progress: ProgressList;
  changedCurrentChallengeAt?: firebase.firestore.Timestamp;
}

const INITIAL_STATE = {
  progress: {},
  changedCurrentChallengeAt: undefined,
};

export const reducer = createReducer<ProgressState, any>(INITIAL_STATE, {
  [Types.CLEAR_PROGRESS]: (state) => ({...state, progress: {}}),
  [Types.SYNC_PROGRESS]: (state, action: AppAction<SyncProgressPayload>) =>
    ({ ...state, progress: { ...state.progress, ...action.payload } }),
  [Types.UPDATE_PROGRESS]: (state, action: AppAction<UpdateProgressPayload>) =>
    ({
      ...state,
      progress: {
        ...state.progress,
        [action.payload.topic]: {
          completedCount: (state.progress[action.payload.topic] || { completedCount: 0 }).completedCount + 1,
          lastCompletedChallengeId: action.payload.id,
        },
      },
    }),
  [Types.SET_CHANGED_CURRENT_CHALLENGE_AT]: (state, action: AppAction<{ timestamp: firebase.firestore.Timestamp}>) => (
    {
      ...state,
      changedCurrentChallengeAt: action.payload.timestamp,
    }
  ),
});
