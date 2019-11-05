import { rootReducer, rootSaga } from '@clue-garden/core';
import { applyMiddleware, createStore } from 'redux';
import createSagaMiddleware from 'redux-saga'
import { composeWithDevTools } from 'redux-devtools-extension';
import ReduxSagaFirebase from 'redux-saga-firebase';
import * as firebase from 'firebase';

import { environment as env } from './environment';
import NavigationService from './navigation/NavigationService';

const firebaseApp = firebase.initializeApp(env.firebaseConfig);

const sagaMiddleware = createSagaMiddleware({
  context: {
    rsf: new ReduxSagaFirebase(firebaseApp),
    navigation: NavigationService
  }
});
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(sagaMiddleware)),
);
sagaMiddleware.run(rootSaga);

export default store;
