import { rootReducer, rootSaga } from '@clue-garden/core';
import { applyMiddleware, createStore } from 'redux';
import createSagaMiddleware from 'redux-saga'
import { composeWithDevTools } from 'redux-devtools-extension';
import ReduxSagaFirebase from 'redux-saga-firebase';
import * as firebase from 'firebase';
import { persistStore, persistReducer } from 'redux-persist';
import { AsyncStorage, Platform } from 'react-native';

import { environment as env } from './environment';
import NavigationService from './navigation/NavigationService';
import ApiClient from './libs/ApiClient';
import LocalStorage from './libs/LocalStorage';
import AnalyticsClient from './libs/AnalyticsClient';
import { registerForPushNotifications } from './registerForPushNotifications';

const firebaseApp = firebase.initializeApp(env.firebaseConfig);

const sagaMiddleware = createSagaMiddleware({
  context: {
    rsf: new ReduxSagaFirebase(firebaseApp),
    navigation: NavigationService,
    notifications: { registerForPushNotifications },
    apiClient: ApiClient,
    localStorage: LocalStorage,
    analytics: AnalyticsClient,
    platformSelector: Platform,
  }
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: ['topics']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const configureStore = () => {
  const store = createStore(
    persistedReducer,
    composeWithDevTools(applyMiddleware(sagaMiddleware)),
  );
  sagaMiddleware.run(rootSaga);

  const persistor = persistStore(store);

  return { store, persistor };
}

export default configureStore;
