import { createSelector } from 'reselect';
import { AppState } from '../typings';

export const selectors = {
  selectSettings: createSelector(
    (state: AppState) => state.settings,
    settings => settings,
  ),
};
