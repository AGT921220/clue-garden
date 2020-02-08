
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import Login from '../pages/Login';
import Signup from '../pages/Signup';
import ForgotPassword from '../pages/ForgotPassword';

const AuthNavigator = createStackNavigator({
  Login: {
    screen: Login,
    path: 'login'
  },
  ForgotPassword: {
    screen: ForgotPassword,
    path: 'forgot-password'
  },
  Signup: {
    screen: Signup,
    path: 'login'
  },
}, {
  initialRouteName: 'Login',
  borderTopColor: 'transparent',
  headerMode: 'none',
  navigationOptions: {
    cardStyle: {
      borderTopWidth: 0,
      backgroundColor: Colors.BG_BEIGE,
      paddingBottom: 0,
    } 
  }
});

export default AuthNavigator;
