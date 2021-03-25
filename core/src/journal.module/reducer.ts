import { createActions, createReducer } from 'reduxsauce';

import { JournalEntry } from '../models/JournalEntry';
import { AppAction } from '../typings';

interface NewJournalPayload {
  entries: JournalEntry[];
}

interface ActionTypes {
  REQUEST_SYNC_JOURNAL: string;
  SYNC_JOURNAL: string;
}

interface ActionCreators {
  requestSyncJournal: (payload?: { force: boolean }) => AppAction;
  syncJournal: (payload: NewJournalPayload) => AppAction<NewJournalPayload>;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestSyncJournal: ['payload'],
  syncJournal: ['payload'],
});

export interface JournalState {
  entries: JournalEntry[];
}

export const reducer = createReducer<JournalState, any>({ entries: []}, {
  [Types.SYNC_JOURNAL]: (_, action: AppAction<NewJournalPayload>) => ({ ...action.payload }),
});
