import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface AuthPayload {
  email: string;
  password: string;
}

interface ActionTypes {
  REQUEST_AUTH_EMAIL_PASSWORD: string;
  REQUEST_AUTH_FACEBOOK: string;
  REQUEST_AUTH_GOOGLE: string;
  AUTH_SUCCESS: string;
}

interface ActionCreators {
  requestAuthEmailPassword: (payload: AuthPayload) => AppAction<AuthPayload>;
  requestAuthFacebook: (payload: { token: string[] }) => AppAction<{ token: string[] }>;
  requestAuthGoogle: (payload: { token: string[] }) => AppAction<{ token: string[] }>;
  authSuccess: (payload: { uid: string }) => AppAction<{ uid: string }>;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestAuthEmailPassword: ['payload'],
  requestAuthFacebook: ['payload'],
  requestAuthGoogle: ['payload'],
  authSuccess: ['payload'],
});

export interface AuthState {
  uid?: string;
}

export const reducer = createReducer<AuthState, any>({}, {
  [Types.AUTH_SUCCESS]: (_, action: AppAction<{ uid: string }>) => ({ ...action.payload }),
});
