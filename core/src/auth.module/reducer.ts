import { createActions, createReducer } from 'reduxsauce';

import { User } from '../models/User';
import { AppAction } from '../typings';

interface AuthPayload {
  email: string;
  password: string;
}

interface SignupPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  birthdate: Date;
  gender: string;
  country: string;
  zipCode: string;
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
  SYNC_PLAN: string;
  START_SYNC_PLAN: string;
  REQUEST_RESET_PASS: string;
  REQUEST_LOGOUT: string;
  LOGOUT_SUCCESS: string;
  REQUEST_SIGNUP: string;
  SIGNUP_SUCCESS: string;
  REQUEST_EDIT_PROFILE: string;
  EDIT_PROFILE_SUCCESS: string;
  COMPLETE_TUTORIAL: string;
  START_SYNC_USER_DATA: string;
  CANCEL_SYNC_USER_DATA: string;
  RECEIVE_SYNC_USER_DATA: string;
  ALL_LEVELS_COMPLETED: string;
}

interface ActionCreators {
  requestAuthEmailPassword: (payload: AuthPayload) => AppAction<AuthPayload>;
  requestAuthFacebook: (payload: { token: string[] }) => AppAction<{ token: string[] }>;
  requestAuthGoogle: (payload: { token: string[] }) => AppAction<{ token: string[] }>;
  authSuccess: () => AppAction;
  syncPlan: () => AppAction;
  syncUser: (payload: User) => AppAction<User>;
  requestResetPass: (payload: ResetPassPayload) => AppAction<ResetPassPayload>;
  requestLogout: () => AppAction;
  logoutSuccess: () => AppAction;
  requestSignup: (payload: SignupPayload) => AppAction<SignupPayload>;
  signupSuccess: () => AppAction;
  requestEditProfile: (payload: SignupPayload) => AppAction<SignupPayload>;
  editProfileSuccess: () => AppAction;
  completeTutorial: () => AppAction;
  startSyncUserData: () => AppAction;
  cancelSyncUserData: () => AppAction;
  receiveSyncUserData: (payload: any) => AppAction;
  allLevelsCompleted: () => AppAction;
  startSyncPlan: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestAuthEmailPassword: ['payload'],
  requestAuthFacebook: ['payload'],
  requestAuthGoogle: ['payload'],
  authSuccess: [],
  syncUser: ['payload'],
  requestResetPass: ['payload'],
  requestLogout: [],
  logoutSuccess: [],
  requestSignup: ['payload'],
  signupSuccess: [],
  requestEditProfile: ['payload'],
  editProfileSuccess: [],
  completeTutorial: [],
  startSyncUserData: [],
  cancelSyncUserData: [],
  receiveSyncUserData: ['payload'],
  allLevelsCompleted: [],
  syncPlan: [],
  startSyncPlan: []
});

export interface AuthState {
  user?: User;
  loggedIn: boolean;
}

export const reducer = createReducer<AuthState, any>({ loggedIn: false }, {
  [Types.SYNC_USER]: ({ user = {} }, action: AppAction<User>) =>
    ({ loggedIn: true, user: { ...user, ...action.payload } }),
  [Types.COMPLETE_TUTORIAL]: ({ loggedIn, user }: AuthState) =>
    ({ loggedIn, user: user ? { ...(user || {}), completedTutorial: true } : undefined }),
  [Types.LOGOUT_SUCCESS]: () => ({ loggedIn: false }),
});
