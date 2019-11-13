
import React from 'react';
import { createDrawerNavigator } from 'react-navigation-drawer';
import { Dimensions } from 'react-native';
import { scale } from 'react-native-size-matters';

import Drawer from '../components/Drawer';
import TabNavigator from './TabNavigator';

const DEVICE_WIDTH = Dimensions.get('window').width;

export default createDrawerNavigator({
  Home: {
    screen: TabNavigator,
  },
}, {
  drawerWidth: DEVICE_WIDTH - scale(100),
  drawerBackgroundColor: 'transparent',
  contentComponent: props => (
    <Drawer {...props} />
  ),
});
