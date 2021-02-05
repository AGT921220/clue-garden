
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import Login from '../pages/Login';
import Signup from '../pages/Signup';
import ForgotPassword from '../pages/ForgotPassword';
import InsertName from '../pages/first-time/InsertName';
import Welcome from '../pages/first-time/Welcome';
import FirstLogin from '../pages/first-time/FirstLogin';
import FirstSignup from '../pages/first-time/FirstSignup';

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
    InsertName: {
        screen: InsertName,
        path: 'insert-name'
    },
    Welcome: {
        screen: Welcome,
        path: 'welcome'
    },
    FirstLogin: {
        screen: FirstLogin,
        path: 'firstlogin'
    },
    FirstSignup: {
        screen: FirstSignup,
        path: 'firstsignup'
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
