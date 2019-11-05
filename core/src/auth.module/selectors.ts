import { createSelector } from 'reselect';
import { AppState } from '../typings';

const selectAuthState = (state: AppState) => state.auth;

export const selectors = {
  selectIsAuthenticated: createSelector(
    selectAuthState,
    authState => !!authState.uid,
  ),
  selectActiveUser: createSelector(
    selectAuthState,
    authState => authState.uid,
  ),
};
