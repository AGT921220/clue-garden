import { createSelector } from 'reselect';
import { AppState } from '../typings';

export const selectors = {
  selectTopics: createSelector(
    (state: AppState) => state.topics,
    topics => topics.map(topic => topic.name),
  ),
};
