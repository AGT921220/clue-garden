import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import TabNavigator from './TabNavigator';

const AppNavigator = createStackNavigator({
  Login: {
    screen: Login,
    path: 'login'
  },
  ForgotPassword: {
    screen: ForgotPassword,
    path: 'forgot-password'
  },
  TabNavigator,
}, {
  initialRouteName: 'TabNavigator',
  borderTopColor: 'transparent',
  headerMode: 'none',
  cardStyle: {
    borderTopWidth: 0,
    backgroundColor: Colors.BG_BEIGE,
    paddingBottom: 0,
  }
});

export default createAppContainer(AppNavigator);
