import { ActivityIndicator } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import TabNavigator from './TabNavigator';
import AuthNavigator from './AuthNavigator';

const AppNavigator = createSwitchNavigator({
  AuthLoading: ActivityIndicator,
  Auth: AuthNavigator,
  App: TabNavigator,
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
