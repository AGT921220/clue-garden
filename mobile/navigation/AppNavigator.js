import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import AuthLoading from '../pages/AuthLoading';
import TabNavigator from './TabNavigator';
import AuthNavigator from './AuthNavigator';

const AppNavigator = createSwitchNavigator({
  AuthLoading: AuthLoading,
  App: TabNavigator,
  Auth: AuthNavigator
}, {
  initialRouteName: 'AuthLoading',
});

export default createAppContainer(AppNavigator);
