import { createSelector } from 'reselect';

import { AppState } from '../typings';

export const selectors = {
  selectJournalEntries: createSelector(
    (state: AppState) => state.journal,
    journal => journal,
  ),
};
