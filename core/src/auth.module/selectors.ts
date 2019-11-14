import { createSelector } from 'reselect';
import { AppState } from '../typings';

export const selectors = {
  selectIsAuthenticated: createSelector(
    (state: AppState) => state.auth,
    ({ loggedIn }) => loggedIn,
  ),
  selectActiveUser: createSelector(
    (state: AppState) => state.auth,
    ({ user }) => user,
  ),
};
