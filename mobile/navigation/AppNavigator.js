import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import Login from '../pages/Login';
import TabNavigator from './TabNavigator';

const AppNavigator = createStackNavigator({
  Login,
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
