import { createSelector } from 'reselect';
import { AppState } from '../typings';
import { selectNavigationParam } from '../utils';

export const selectors = {
  makeSelectProgressForTopic: () => createSelector(
    (state: AppState) => state.progress.progress,
    (state: AppState) => state.challenges,
    selectNavigationParam('topic'),
    (progress, { challenges = [] }, topic) => ({
      done: (progress[topic] || { completedCount: 0 }).completedCount,
      total: challenges.filter(chl => chl.topic === topic).length,
    }),
  ),
  selectProgressPerTopic: createSelector(
    (state: AppState) => state.challenges,
    (state: AppState) => state.topics,
    (state: AppState) => state.progress.progress,
    ({ challenges = [] }, topics, progress) => topics.map(topic => ({
      ...topic,
      done: (progress[topic.name] || { completedCount: 0 }).completedCount,
      total: challenges.filter(chl => chl.topic === topic.name).length,
    })),
  ),
  selectProgress: createSelector(
    (state: AppState) => state.challenges,
    (state: AppState) => state.progress.progress,
    ({ challenges = [] }, progress) => ({
      done: Object.keys(progress).reduce((acum, cur) => acum + progress[cur].completedCount, 0),
      total: challenges.length,
    }),
  ),
  selectCompletedChallenges: createSelector(
    (state: AppState) => state.level,
    (state: AppState) => state.progress.progress,
    (level, progress) =>
      (level.level - 1) * 21 + Object.keys(progress).reduce((acum, cur) => acum + progress[cur].completedCount, 0),      
  ),
  selectChangedCurrentChallengeAt: createSelector(
    (state: AppState) => state.progress,
    (progress) => progress.changedCurrentChallengeAt,
  ),
};
