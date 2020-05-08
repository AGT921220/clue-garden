import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, put, select, take } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { JournalEntry } from '../models/JournalEntry';
import { User } from '../models/User';
import { Creators as JournalCreators, Types as JorunalTypes } from './reducer';

import 'firebase/firestore';

function* syncJournal(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(JorunalTypes.REQUEST_SYNC_JOURNAL)) {
    try {
      const user: User = yield select(authSelectors.selectActiveUser);
      const ref = firebase.firestore().collection('journal').doc(user.id).collection('entries')
        .orderBy('date', 'desc');

      const snap: firebase.firestore.QuerySnapshot = yield call(
        rsf.firestore.getCollection,
        ref as any,
      );

      yield put(JournalCreators.syncJournal({
        entries: snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as JournalEntry)),
      }));
    } catch {
      // Do nothing for now.
    }
  }
}

export const sagas = [
  syncJournal,
];
