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
}

interface ActionCreators {
  requestSyncChallenges: (payload?: { force: boolean }) => AppAction<{ force: boolean }>;
  syncChallenges: (payload: NewChallengesPayload) => AppAction<NewChallengesPayload>;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestSyncChallenges: ['payload'],
  syncChallenges: ['payload'],
});

export interface ChallengesState {
  challenges?: Challenge[];
  level?: number;
}

export const reducer = createReducer<ChallengesState, any>({}, {
  [Types.SYNC_CHALLENGES]: (_, action: AppAction<NewChallengesPayload>) => ({ ...action.payload }),
});
