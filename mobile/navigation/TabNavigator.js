import React from 'react';
import { Text, View, Image, StyleSheet } from 'react-native';
import { createMaterialBottomTabNavigator } from 'react-navigation-material-bottom-tabs';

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

const TabNavigator = createMaterialBottomTabNavigator({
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
        tabBarColor,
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
  activeColor: 'transparent',
  barStyle: {
    borderTopWidth: 0,
    borderTopColor: 'red',
    backgroundColor: Colors.BG_BEIGE,
    overflow: "visible",
    transform: [{ scaleY: 2 }],
    shadowColor: 'none',
  }
});

const styles = StyleSheet.create({
  icon: {
    marginTop: scale(-20),
    height: scale(58),
    width: scale(58),
    transform: [{ scaleY: 0.5 }],
  },
  centerIcon: {
    transform: [{ scaleY: 0.5 }],
    marginTop: scale(-26),
  }
});

export default TabNavigator;
