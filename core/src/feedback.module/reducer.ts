import { createActions } from 'reduxsauce';
import { AppAction } from '../typings';

interface ActionTypes {
  PREPARE_FEEDBACK: string;
  SEND_FEEDBACK: string;
  CANCEL_FEEDBACK: string;
}

interface ActionCreators {
  prepareFeedback: (payload: { id: string }) => AppAction<{ id: string }>;
  sendFeedback: (payload: { body: string }) => AppAction<{ body: string }>;
  cancelFeedback: () => AppAction;
}

export const { Types, Creators } = createActions<ActionTypes, ActionCreators>({
  prepareFeedback: ['payload'],
  sendFeedback: ['payload'],
  cancelFeedback: [],
});
