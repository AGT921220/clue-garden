import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, race, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { selectors as challengesSelectors } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Challenge } from '../models/Challenge';
import { User } from '../models/User';
import { Types as FeedbackTypes } from './reducer';

import 'firebase/firestore';

function* sendFeedback(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');

  while (true) {
    const { payload: { id } } = yield take(FeedbackTypes.PREPARE_FEEDBACK);
    const user: User = yield select(authSelectors.selectActiveUser);
    const challenge: Challenge = yield select(challengesSelectors.makeSelectChallenge(id));
    const { level, topic } = challenge;
    const { send, cancel } = yield race({
      send: take(FeedbackTypes.SEND_FEEDBACK),
      cancel: take(FeedbackTypes.CANCEL_FEEDBACK),
    });

    if (cancel) {
      continue;
    }

    const { body } = send.payload;
    try {
      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        { journalEntriesCount: (user.journalEntriesCount || 0) + 1 },
      );
      yield call(
        rsf.firestore.addDocument,
        `journal/${user.id}/entries`,
        {
          authorId: user.id,
          body,
          level,
          topic,
          challengeId: id,
          date: new Date(),
        },
      );
      yield call(ga.logEvent, 'journal_entry_success');
      yield call(ga.logEvent, 'journal_entry_character_lenght', {length: body.length});
    } catch (e) {
      // yield put(ErrorCreators.error(new AppError(e.message)));
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    }
  }
}

export const sagas = [
  sendFeedback,
];
