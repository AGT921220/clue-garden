import { createSelector } from 'reselect';

import { AppState } from '../typings';
import { selectNavigationParam } from '../utils';

export const selectors = {
  makeSelectNextChallenge: () => createSelector(
    (state: AppState) => state.challenges,
    (state: AppState) => state.auth,
    (state: AppState) => state.progress,
    selectNavigationParam('topic'),
    ({ challenges = [] }, { user }, progress, topic) => challenges.find(c => c.topic === topic &&
      c.level === user!.level &&
      c.previous === ((progress[topic] || { lastCompletedChallengeId: '' }).lastCompletedChallengeId),
    ),
  ),
  selectActiveChallenge: createSelector(
    (state: AppState) => state.challenges,
    ({ challenges = [], active }) => challenges.find(c => c.id === active),
  ),
  selectLevel: createSelector(
    (state: AppState) => state.challenges,
    ({ level = -1 }) => level,
  ),
};
