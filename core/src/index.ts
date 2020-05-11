import { combineReducers } from 'redux';
import { SagaIterator } from 'redux-saga';
import { all, take } from 'redux-saga/effects';
import { resettableReducer } from 'reduxsauce';

import { reducer as auth, sagas as authSagas, Types as AuthTypes } from './auth.module';
import { reducer as challenges, sagas as challengeSagas } from './challenges.module';
import { sagas as contactSagas } from './contact.module';
import { reducer as error } from './error.module';
import { reducer as faqs } from './faqs.module';
import { sagas as feedbackSagas } from './feedback.module';
import { reducer as journal, sagas as journalSagas } from './journal.module';
import { reducer as level } from './level.module';
import { reducer as loading } from './loading.module';
import { reducer as notifications, sagas as notificationsSagas } from './notifications.module';
import { reducer as progress, sagas as progressSagas } from './progress.module';
import { sagas as routingSagas } from './routing.module';
import { reducer as settings, sagas as settingsSagas } from './settings.module';
import { reducer as topics } from './topics.module';
import { forkList } from './utils';

export { Creators as AuthCreators, selectors as authSelectors } from './auth.module';
export { Creators as ChallengesCreators, selectors as challengesSelectors } from './challenges.module';
export { Creators as ContactCreators } from './contact.module';
export { AppError, Creators as ErrorCreators, selectors as errorSelectors } from './error.module';
export { selectors as faqsSelectors } from './faqs.module';
export { Creators as FeedbackCreators } from './feedback.module';
export { Creators as JournalCreators, selectors as journalSelectors } from './journal.module';
export { selectors as levelSelectors } from './level.module';
export { Creators as LoadingCreators, selectors as loadingSelectors } from './loading.module';
export { Creators as ProgressCreators, selectors as progressSelectors } from './progress.module';
export { Creators as RoutingCreators } from './routing.module';
export { Creators as SettingsCreators, selectors as settingsSelectors } from './settings.module';
export { selectors as topicsSelectors } from './topics.module';

export * from './typings';

const resettable = resettableReducer(AuthTypes.LOGOUT_SUCCESS);

export const rootReducer = combineReducers({
  auth,
  challenges: resettable(challenges),
  error,
  faqs,
  journal: resettable(journal),
  level: resettable(level),
  loading,
  notifications: resettable(notifications),
  progress: resettable(progress),
  settings: resettable(settings),
  topics,
});

export function* rootSaga(): SagaIterator {
  yield take('INIT');
  yield all([
    ...forkList(authSagas),
    ...forkList(challengeSagas),
    ...forkList(contactSagas),
    ...forkList(feedbackSagas),
    ...forkList(journalSagas),
    ...forkList(notificationsSagas),
    ...forkList(routingSagas),
    ...forkList(settingsSagas),
    ...forkList(progressSagas),
  ]);
}
