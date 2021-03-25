import { createSelector } from 'reselect';
import { AppState } from '../typings';

const selectErrorState = (state: AppState) => state.error;

export const selectors = {
  selectHasError: createSelector(
    selectErrorState,
    errorState => !!errorState.error,
  ),
  selectAppError: createSelector(
    selectErrorState,
    errorState => errorState.error,
  ),
};
