import { ActivityIndicator } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import DrawerNavigator from './DrawerNavigator';
import AuthNavigator from './AuthNavigator';
import ChallengeFeedback from '../pages/ChallengeFeedback';
import LevelCompleted from '../pages/LevelCompleted';

const AppNavigator = createSwitchNavigator({
  AuthLoading: ActivityIndicator,
  Auth: AuthNavigator,
  App: DrawerNavigator,
  Feedback: ChallengeFeedback,
  LevelCompleted: LevelCompleted,
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
