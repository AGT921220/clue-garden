import { createSelector } from 'reselect';
import { AppState } from '../typings';

export const selectAuthState = (state: AppState) => state.auth;

export const selectors = {
  selectIsAuthenticated: createSelector(
    selectAuthState,
    ({ loggedIn }) => loggedIn,
  ),
  selectActiveUser: createSelector(
    selectAuthState,
    ({ user }) => user,
  ),
  selectActiveUserLevel: createSelector(
    selectAuthState,
    ({ loggedIn, user }) => loggedIn ? user!.level : 1,
  ),
};
