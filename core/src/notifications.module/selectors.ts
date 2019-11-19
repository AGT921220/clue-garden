import { createSelector } from 'reselect';
import { AppState } from '../typings';

export const selectors = {
  selectNotificationsActive: createSelector(
    (state: AppState) => state.notifications,
    ({ active }) => active,
  ),
};
