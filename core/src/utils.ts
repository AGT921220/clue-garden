import { SagaIterator } from 'redux-saga';
import { fork } from 'redux-saga/effects';
import { NavigationPayload } from './routing.module';
import { AppAction, AppState, PropsWithNavigation } from './typings';

export const forkList = (sagas: Array<() => SagaIterator>) => sagas.map(fork);
export const selectNavigationParam = (key: string) => (_: AppState, { navigation }: PropsWithNavigation) =>
  navigation.getParam(key);
export const onRoute = (route: string) => (action: AppAction<NavigationPayload>) => action.payload.route === route;
