import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from 'react-navigation-tabs';

import { scale } from 'react-native-size-matters';

import homeIcon from '../assets/icons/home-icon.png';
import aboutIcon from '../assets/icons/about-icon.png';
import faqsIcon from '../assets/icons/faqs-icon.png';
import settingsIcon from '../assets/icons/settings-icon.png';
import { Colors } from '../constants';

import HomeNavigator from './HomeNavigator';
import ProgressTracker from '../pages/ProgressTracker';
import Faqs from '../pages/Faqs';
import ProgressIcon from '../components/ProgressIcon';
import Settings from '../pages/Settings';
import About from '../pages/About';

const TabNavigator = createBottomTabNavigator({
  Home: {
    screen: HomeNavigator,
    navigationOptions: ({ navigation }) => {
      let tabBarColor = Colors.BG_BEIGE;
      const lastRoute = navigation.state.routes[navigation.state.routes.length - 1];
      if (lastRoute.routeName === 'Challenge') {
        tabBarColor = Colors.BG_LIGHT_BLUE
      }

      return({
        tabBarIcon: () => (<Image style={styles.icon} source={homeIcon} />),
        tabBarOptions: {
          showLabel: false,
          borderTopColor: 'transparent',
          style: {
            borderTopWidth: 0,
            backgroundColor: tabBarColor,
            paddingBottom: scale(30),
            height: scale(80),
            justifyContent: 'center'
          }
        },
      })
    }
  },
  About: {
    screen: About,
    path: 'about',
    navigationOptions: {
      tabBarIcon: () => (<Image style={styles.icon} source={aboutIcon}  />)
    }
  },
  Progress: {
    screen: ProgressTracker,
    path: 'progress',
    navigationOptions: {
      tabBarIcon: () =>
        <ProgressIcon
          style={styles.centerIcon}
          color={Colors.BTN_PRIMARY}
          height={scale(68)}
          strokeWidth={1}
          width={scale(68)}
        />,
    }
  },
  Faqs: {
    screen: Faqs,
    path: 'faqs',
    navigationOptions: {
      tabBarIcon: () => (<Image style={styles.icon} source={faqsIcon}  />)
    }
  },
  Settings: {
    screen: Settings,
    path: 'settings',
    navigationOptions: {
      tabBarIcon: () => (<Image style={styles.icon} source={settingsIcon}  />)
    }
  },
},
{
  initialRouteName: 'Home',
  tabBarOptions: {
    showLabel: false,
    borderTopColor: 'transparent',
    style: {
      borderTopWidth: 0,
      backgroundColor: Colors.BG_BEIGE,
      paddingBottom: scale(30),
      height: scale(80),
      justifyContent: 'center'
    }
  }
});

const styles = StyleSheet.create({
  icon: {
    height: scale(64),
    width: scale(64),
    position: 'relative',
    top: scale(15)
  },
  centerIcon: {
    height: scale(74),
    width: scale(74),
    position: 'relative',
    top: scale(15)
  }
});

export default TabNavigator;
