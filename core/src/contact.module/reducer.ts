import { createActions } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  REQUEST_SEND_MESSAGE: string;
}

interface ActionCreators {
  requestSendMessage: (payload: { message: string }) => AppAction<{ message: string }>;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  requestSendMessage: ['payload'],
});
