import { createSelector } from 'reselect';

import { AppState } from '../typings';

export const selectTopicsState = (state: AppState) => state.topics;

export const selectors = {
  selectTopics: createSelector(
    selectTopicsState,
    topics => topics.map(topic => topic.name),
  ),
};
