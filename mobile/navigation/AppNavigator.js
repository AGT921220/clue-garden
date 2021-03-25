import { ActivityIndicator } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import DrawerNavigator from './DrawerNavigator';
import AuthNavigator from './AuthNavigator';
import ChallengeFeedback from '../pages/ChallengeFeedback';
import LevelCompleted from '../pages/LevelCompleted';
import AllLevelsCompleted from '../pages/AllLevelsCompleted';
import WelcomeLevel from '../pages/WelcomeLevel';
import NeedsPlan from '../pages/NeedsPlan';

const AppNavigator = createSwitchNavigator({
  AuthLoading: ActivityIndicator,
  Auth: AuthNavigator,
  App: DrawerNavigator,
  Feedback: ChallengeFeedback,
  LevelCompleted: LevelCompleted,
  WelcomeLevel: WelcomeLevel,
  AllLevelsCompleted: AllLevelsCompleted,
  NeedsPlan: NeedsPlan,
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
