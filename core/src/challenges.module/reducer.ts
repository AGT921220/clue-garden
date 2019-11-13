import { createActions, createReducer } from 'reduxsauce';

import { Challenge } from '../models/Challenge';
import { AppAction } from '../typings';

interface NewChallengesPayload {
  challenges: Challenge[];
  level: number;
}

interface ActionTypes {
  REQUEST_SYNC_CHALLENGES: string;
  SYNC_CHALLENGES: string;
  REQUEST_START_CHALLENGE: string;
  START_CHALLENGE: string;
  REQUEST_FINISH_CHALLENGE: string;
  FINISH_CHALLENGE: string;
}

interface ActionCreators {
  requestSyncChallenges: (payload?: { force: boolean }) => AppAction<{ force: boolean }>;
  syncChallenges: (payload: NewChallengesPayload) => AppAction<NewChallengesPayload>;
  requestStartChallenge: (payload: { id: string }) => AppAction<{ id: string }>;
  startChallenge: (payload: { id: string }) => AppAction<{ id: string }>;
  requestFinishChallenge: () => AppAction;
  finishChallenge: (payload: { topic: string }) => AppAction<{ topic: string }>;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestSyncChallenges: ['payload'],
  syncChallenges: ['payload'],
  requestStartChallenge: ['payload'],
  startChallenge: ['payload'],
  requestFinishChallenge: [],
  finishChallenge: ['payload'],
});

export interface ChallengesState {
  challenges?: Challenge[];
  level?: number;
  active?: string;
}

export const reducer = createReducer<ChallengesState, any>({}, {
  [Types.SYNC_CHALLENGES]: (_, action: AppAction<NewChallengesPayload>) => ({ ...action.payload }),
  [Types.START_CHALLENGE]: (state, action: AppAction<{ id: string }>) =>
    ({ ...state, active: action.payload.id }),
  [Types.FINISH_CHALLENGE]: ({ active, ...state }) =>
    ({ ...state }),
});
