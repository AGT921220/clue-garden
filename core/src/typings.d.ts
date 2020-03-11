import { Action } from 'redux';

import { AuthState } from './auth.module';
import { ChallengesState } from './challenges.module';
import { AppError, ErrorState } from './error.module';
import { FaqsState } from './faqs.module';
import { LevelState } from './level.module';
import { LoadingState } from './loading.module';
import { NotificationsState } from './notifications.module';
import { ProgressState } from './progress.module';
import { SettingsState } from './settings.module';
import { TopicsState } from './topics.module';

export interface AppAction<TPayload = undefined> extends Action<string> {
  payload: TPayload;
}

export interface AppErrorAction extends Action<'ERROR'> {
  error: AppError;
}

export interface AppState {
  auth: AuthState;
  challenges: ChallengesState;
  error: ErrorState;
  level: LevelState;
  loading: LoadingState;
  notifications: NotificationsState;
  progress: ProgressState;
  settings: SettingsState;
  topics: TopicsState;
  faqs: FaqsState;
}

export interface PropsWithNavigation {
  navigation: {
    getParam: (key: string) => string;
  };
}
