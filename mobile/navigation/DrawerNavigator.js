
import React from 'react';
import { createDrawerNavigator } from 'react-navigation-drawer';
import { Dimensions } from 'react-native';
import { scale } from 'react-native-size-matters';

import Drawer from '../components/Drawer';
import TabNavigator from './TabNavigator';
import Profile from './ProfileNavigator';
import ContactForm from '../pages/ContactForm';
import Tutorial from '../pages/Tutorial';
import Terms from '../pages/Terms';
import Privacy from '../pages/Privacy';

const DEVICE_WIDTH = Dimensions.get('window').width;

export default createDrawerNavigator({
  Home: {
    screen: TabNavigator,
  },
  Contact: {
    screen: ContactForm,
  },
  Terms: {
    screen: Terms,
  },
  Privacy: {
    screen: Privacy,
  },
  Profile: {
    screen: Profile,
  },
  Tutorial: {
    screen: Tutorial,
  },
}, {
  drawerWidth: DEVICE_WIDTH - scale(100),
  drawerBackgroundColor: 'transparent',
  contentComponent: props => (
    <Drawer {...props} />
  ),
});
