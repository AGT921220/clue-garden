import { createActions, createReducer } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  REQUEST_UPDATE_SETTINGS: string;
  UPDATE_SETTINGS: string;
}

interface ActionCreators {
  requestUpdateSettings: (payload: Partial<SettingsState>) => AppAction<Partial<SettingsState>>;
  updateSettings: (payload: Partial<SettingsState>) => AppAction<Partial<SettingsState>>;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestUpdateSettings: ['payload'],
  updateSettings: ['payload'],
});

export interface SettingsState {
  notifications: boolean;
  hour: number;
}

export const reducer = createReducer<SettingsState, any>({ notifications: false, hour: 9 }, {
  [Types.UPDATE_SETTINGS]: (state, action: AppAction<Partial<SettingsState>>) => ({
    ...state,
    ...action.payload,
  }),
});
