import { createSelector } from 'reselect';
import { AppState } from '../typings';

const selectLoadingState = (state: AppState) => state.loading;

export const selectors = {
  selectAppLoading: createSelector(
    selectLoadingState,
    loadingState => loadingState.loading,
  ),
};
