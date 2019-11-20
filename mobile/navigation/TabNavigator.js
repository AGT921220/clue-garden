import React from 'react';
import { Text, View, Image, StyleSheet } from 'react-native';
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

const dummyScreen = (text) => () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.BG_BEIGE }}>
      <Text>{text}</Text>
    </View>
  );
}

const TabNavigator = createBottomTabNavigator({
  Home: {
    screen: HomeNavigator,
    navigationOptions: {
      tabBarIcon: () => (<Image style={styles.icon} source={homeIcon}  />)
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
          color={Colors.BTN_PRIMARY}
          height={scale(76)}
          strokeWidth={1}
          width={scale(76)}
        />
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
      paddingBottom: scale(30)
    }
  }
});

const styles = StyleSheet.create({
  icon: {
    height: scale(64),
    width: scale(64),
  },
  centerIcon: {
    height: scale(74),
    width: scale(74),
  }
});

export default TabNavigator;
