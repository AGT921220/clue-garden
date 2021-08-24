import * as firebase from 'firebase';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import { call, getContext, select, spawn, take, put } from 'redux-saga/effects';

import { selectors as authSelectors } from '../auth.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { User } from '../models/User';
import { Types as ContactTypes } from './reducer';

import 'firebase/firestore';
import 'firebase/functions';

function* contactUs(): SagaIterator {
  const ga = yield getContext('analytics');
  while (true) {
    const { payload: { message } } = yield take(ContactTypes.REQUEST_SEND_MESSAGE);
    const user: User = yield select(authSelectors.selectActiveUser);

    yield spawn(sendMail, user.email, message);
    yield spawn(saveFeedbackInFirestore, user.id, message, user);
    yield call(ga.logEvent, 'contact_us_sent');
  }
}

function* sendMail(sender: string, body: string): SagaIterator {
  try {
    const contact = firebase.functions().httpsCallable('contact');
    yield call(contact, { sender, body });
  } catch (e) {
    console.log({e})
    // yield put(ErrorCreators.error(new AppError(e.message)));
    yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
  }
}

function* saveFeedbackInFirestore(sender: string, body: string, user: User): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  yield call(
    rsf.firestore.addDocument,
    'messages',
    { sender, body, lastname: user.firstname, firstname: user.lastname,  email: user.email },
  );
}

export const sagas = [
  contactUs,
];
