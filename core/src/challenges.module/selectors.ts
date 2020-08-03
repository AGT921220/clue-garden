import { createSelector } from 'reselect';

import { AppState } from '../typings';
import { selectNavigationParam } from '../utils';

export const selectors = {
  makeSelectNextChallenge: () => createSelector(
    (state: AppState) => state.challenges,
    (state: AppState) => state.level,
    (state: AppState) => state.progress,
    selectNavigationParam('topic'),
    ({ challenges = [] }, level, progress, topic) => challenges.find(c => c.topic === topic &&
      c.level === level.level &&
      c.previous === ((progress.progress[topic] || { lastCompletedChallengeId: '' }).lastCompletedChallengeId),
    ),
  ),
  selectActiveChallenge: createSelector(
    (state: AppState) => state.challenges,
    ({ challenges = [], active }) => challenges.find(c => c.id === active),
  ),
  makeSelectChallenge: (challengeId: string) => createSelector(
    (state: AppState) => state.challenges,
    ({ challenges = [] }) => challenges.find(c => c.id === challengeId),
  ),
  selectLevel: createSelector(
    (state: AppState) => state.challenges,
    ({ level = -1 }) => level,
  ),
};
