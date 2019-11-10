import { ActivityIndicator } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import TabNavigator from './TabNavigator';
import AuthNavigator from './AuthNavigator';
import ChallengeAccepted from '../pages/ChallengeAccepted';

const AppNavigator = createSwitchNavigator({
  AuthLoading: ActivityIndicator,
  Auth: AuthNavigator,
  App: TabNavigator,
  Challenge: ChallengeAccepted,
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
