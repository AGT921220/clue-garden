import { ActivityIndicator } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import DrawerNavigator from './DrawerNavigator';
import AuthNavigator from './AuthNavigator';
import ChallengeAccepted from '../pages/ChallengeAccepted';

const AppNavigator = createSwitchNavigator({
  AuthLoading: ActivityIndicator,
  Auth: AuthNavigator,
  App: DrawerNavigator,
  Challenge: ChallengeAccepted,
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
