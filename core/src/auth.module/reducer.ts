import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface AuthPayload {
  email: string;
  password: string;
}

interface ResetPassPayload {
  email: string;
  url: string;
}

interface ActionTypes {
  REQUEST_AUTH_EMAIL_PASSWORD: string;
  REQUEST_AUTH_FACEBOOK: string;
  REQUEST_AUTH_GOOGLE: string;
  AUTH_SUCCESS: string;
  SYNC_USER: string;
  REQUEST_RESET_PASS: string;
  PROVIDE_RESET_EMAIL: string;
  CANCEL_RESET: string;
  REQUEST_LOGOUT: string;
  LOGOUT_SUCCESS: string;
}

interface ActionCreators {
  requestAuthEmailPassword: (payload: AuthPayload) => AppAction<AuthPayload>;
  requestAuthFacebook: (payload: { token: string[] }) => AppAction<{ token: string[] }>;
  requestAuthGoogle: (payload: { token: string[] }) => AppAction<{ token: string[] }>;
  authSuccess: () => AppAction;
  syncUser: (payload: { uid: string }) => AppAction<{ uid: string }>;
  requestResetPass: () => AppAction;
  provideResetEmail: (payload: ResetPassPayload) => AppAction<ResetPassPayload>;
  cancelReset: () => AppAction;
  requestLogout: () => AppAction;
  logoutSuccess: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestAuthEmailPassword: ['payload'],
  requestAuthFacebook: ['payload'],
  requestAuthGoogle: ['payload'],
  authSuccess: [],
  syncUser: ['payload'],
  requestResetPass: [],
  provideResetEmail: ['payload'],
  cancelReset: [],
  requestLogout: [],
  logoutSuccess: [],
});

export interface AuthState {
  uid?: string;
}

export const reducer = createReducer<AuthState, any>({}, {
  [Types.SYNC_USER]: (_, action: AppAction<{ uid: string }>) => ({ ...action.payload }),
  [Types.LOGOUT_SUCCESS]: () => ({}),
});
