import { createSelector } from 'reselect';

import { selectTopicsState } from '../topics.module';
import { AppState } from '../typings';
import { selectNavigationParam } from '../utils';

const selectChallengesState = (state: AppState) => state.challenges;

export const selectors = {
  makeSelectNextChallenge: () => createSelector(
    selectChallengesState,
    (state: AppState) => state.auth,
    selectNavigationParam('topic'),
    ({ challenges = [] }, { user }, topic) => challenges.find(c => c.topic === topic &&
      c.level === user!.level &&
      c.previous === (user!.lastCompletedChallenges[topic] || ''),
    ),
  ),
  makeSelectProgressForTopic: () => createSelector(
    selectChallengesState,
    (state: AppState) => state.auth,
    selectNavigationParam('topic'),
    ({ challenges = [] }, { user }, topic) => ({
      done: user!.progress[topic] || 0,
      total: challenges.filter(chl => chl.topic === topic).length,
    }),
  ),
  selectLevel: createSelector(
    selectChallengesState,
    ({ level = -1 }) => level,
  ),
  selectProgressPerTopic: createSelector(
    selectChallengesState,
    selectTopicsState,
    (state: AppState) => state.auth,
    ({ challenges = [] }, topics, { user }) => topics.map(topic => ({
      ...topic,
      done: user!.progress[topic.name] || 0,
      total: challenges.filter(chl => chl.topic === topic.name).length,
    })),
  ),
  selectProgress: createSelector(
    selectChallengesState,
    (state: AppState) => state.auth,
    ({ challenges = [] }, { user }) => ({
      done: Object.keys(user!.progress).reduce((acum, cur) => acum + user!.progress[cur], 0),
      total: challenges.length,
    }),
  ),
};
