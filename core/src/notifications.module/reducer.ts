import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  REQUEST_PERMISSION: string;
  GRANT_PERMISSION: string;
  REVOKE_PERMISSION: string;
  UNBLOCK_PERMISSIONS: string;
}

interface ActionCreators {
  requestPermission: (payload: { hour: number }) => AppAction<{ hour: number }>;
  grantPermission: (payload: { token: string; hour: number }) => AppAction<{ token: string; hour: number }>;
  revokePermission: () => AppAction;
  unblockPermissions: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestPermission: ['payload'],
  grantPermission: ['payload'],
  revokePermission: [],
  unblockPermissions: [],
});

export interface NotificationsState {
  active: boolean;
}

export const reducer = createReducer<NotificationsState, any>({ active: false }, {
  [Types.GRANT_PERMISSION]: () => ({ active: true }),
  [Types.REVOKE_PERMISSION]: () => ({ active: false }),
});
