import { createSelector } from 'reselect';
import { AppState } from '../typings';

export const selectors = {
  selectCurrentLevel: createSelector(
    (state: AppState) => state.level,
    level => level.level,
  ),
};
