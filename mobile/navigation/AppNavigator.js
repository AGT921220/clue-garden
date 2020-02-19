import { ActivityIndicator } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import DrawerNavigator from './DrawerNavigator';
import AuthNavigator from './AuthNavigator';
import ChallengeFeedback from '../pages/ChallengeFeedback';

const AppNavigator = createSwitchNavigator({
  AuthLoading: ActivityIndicator,
  Auth: AuthNavigator,
  App: DrawerNavigator,
  Feedback: ChallengeFeedback,
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
