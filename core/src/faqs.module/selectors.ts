import { createSelector } from 'reselect';

import { AppState } from '../typings';

export const selectors = {
  selectFaqs: createSelector(
    (state: AppState) => state.faqs,
    faqs => faqs,
  ),
};
