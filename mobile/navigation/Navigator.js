import React from 'react';
import { Text, View, Image, StyleSheet } from 'react-native';
import { createAppContainer } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';

import homeIcon from '../assets/icons/home-icon.png';
import aboutIcon from '../assets/icons/about-icon.png';
import progressIcon from '../assets/icons/progress-icon.png';
import faqsIcon from '../assets/icons/faqs-icon.png';
import settingsIcon from '../assets/icons/settings-icon.png';

import Home from '../pages/Home';

const dummyScreen = (text) => () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{text}</Text>
    </View>
  );
}

const TabNavigator = createBottomTabNavigator({
    Home: {
      screen: Home,
      navigationOptions: {
        tabBarIcon: () => (<Image style={styles.icon} source={homeIcon}  />)
      }
    },
    About: {
      screen: dummyScreen('About'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={styles.icon} source={aboutIcon}  />)
      }
    },
    Progress: {
      screen: dummyScreen('Progress'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={styles.centerIcon} source={progressIcon}  />)
      }
    },
    Faqs: {
      screen: dummyScreen('Faqs'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={styles.icon} source={faqsIcon}  />)
      }
    },
    Settings: {
      screen: dummyScreen('Settings'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={styles.icon} source={settingsIcon}  />)
      }
    },
  },
  {
    tabBarOptions: {
      showLabel: false,
      borderTopColor: 'transparent',
      style: {
        borderTopWidth: 0,
        backgroundColor: 'transparent',
        paddingBottom: 10
      }
    }
  });

const styles = StyleSheet.create({
  icon: {
    height: 64,
    width: 64
  },
  centerIcon: {
    height: 74,
    width: 74
  }
});

export default createAppContainer(TabNavigator);
