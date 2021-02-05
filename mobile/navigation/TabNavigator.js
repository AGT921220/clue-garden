import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import { scale } from 'react-native-size-matters';
import { Colors } from '../constants';

import HomeNavigator from './HomeNavigator';
import ProgressNavigator from './ProgressNavigator';
import Faqs from '../pages/Faqs';
import ProgressIcon from '../components/ProgressIcon';
import TutorialNavigator from './TutorialNavigator';
import About from '../pages/About';
import BottomTabIcon from '../components/BottomTabIcon';
import BottomTabBarWithGradient from '../components/BottomTabBarWithGradient';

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
        tabBarIcon: ({ focused }) => (<BottomTabIcon active={focused} type="home"/>),
        tabBarOptions: {
          showLabel: false,
          borderTopColor: 'transparent',
          style: {
            borderTopWidth: 0,
            backgroundColor: 'transparent',
            position: 'absolute',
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
      tabBarIcon: ({ focused }) => (<BottomTabIcon active={focused} type="about" />),
        tabBarComponent: (props) => {
            return (
                <BottomTabBarWithGradient {...props} colors={[Colors.WHITE_TRANSPARENT, '#FFF3DA']} />
            );
        },
    }
  },
  Progress: {
    screen: ProgressNavigator,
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
        tabBarComponent: (props) => {
            return (
                <BottomTabBarWithGradient {...props} colors={[Colors.WHITE_TRANSPARENT, '#FFF3DA']} />
            );
        },
    }
  },
  Faqs: {
    screen: Faqs,
    path: 'faqs',
    navigationOptions: {
        tabBarIcon: ({ focused }) => (<BottomTabIcon active={focused} type="faqs" />),
        tabBarComponent: (props) => {
            return (
                <BottomTabBarWithGradient {...props} colors={[Colors.WHITE_TRANSPARENT, '#FFF3DA']} />
            );
        },
    },
  },
  Tutorial: {
    screen: TutorialNavigator,
    path: 'tutorial',
    navigationOptions: {
      tabBarIcon: ({ focused }) => (<BottomTabIcon active={focused} type="tutorial" />),
      tabBarOptions: {
        style: {
          display: 'none'
        }
      },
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
      backgroundColor: 'transparent',
      paddingBottom: scale(30),
      position: 'absolute',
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
  iconWhite: {
    height: scale(40),
    width: scale(40),
    position: 'relative',
    top: scale(15)
  },
  centerIcon: {
    height: scale(76),
    width: scale(74),
    position: 'relative',
    top: scale(15)
  }
});

export default TabNavigator;
