import { SagaIterator } from 'redux-saga';
import { call, getContext, take } from 'redux-saga/effects';

import { Types } from './actions';

function* onNavigate(): SagaIterator {
  const { navigate } = yield getContext('navigation');

  while (true) {
    const { payload } = yield take(Types.NAVIGATE);
    yield call(navigate, payload.route, payload.params);
  }
}

function* onGoBack(): SagaIterator {
  const { goBack } = yield getContext('navigation');

  while (yield take(Types.GO_BACK)) {
    yield call(goBack);
  }
}

export const sagas = [
  onNavigate,
  onGoBack,
];
