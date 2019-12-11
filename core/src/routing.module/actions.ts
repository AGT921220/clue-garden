import { createActions } from 'reduxsauce';
import { AppAction } from '../typings';

export interface NavigationPayload {
  route: string;
  params?: { [key: string]: string };
}

interface ActionTypes {
  NAVIGATE: string;
  RESET_STACK: string;
  GO_BACK: string;
}

interface ActionCreators {
  navigate: (payload: NavigationPayload) => AppAction<NavigationPayload>;
  resetStack: (payload: NavigationPayload) => AppAction<NavigationPayload>;
  goBack: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  navigate: ['payload'],
  resetStack: ['payload'],
  goBack: [],
});
