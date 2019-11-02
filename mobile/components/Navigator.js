import React from 'react';
import { Text, View, Image } from 'react-native';
import { createAppContainer } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';

import homeIcon from '../assets/icons/home-icon.png';
import aboutIcon from '../assets/icons/about-icon.png';
import progressIcon from '../assets/icons/progress-icon.png';
import faqsIcon from '../assets/icons/faqs-icon.png';
import settingsIcon from '../assets/icons/settings-icon.png';

const dummyScreen = (text) => () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{text}</Text>
    </View>
  );
}

const TabNavigator = createBottomTabNavigator({
    Home: {
      screen: dummyScreen('Home'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={{width: 50, height: 50}} source={homeIcon}  />)
      }
    },
    About: {
      screen: dummyScreen('About'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={{width: 50, height: 50}} source={aboutIcon}  />)
      }
    },
    Progress: {
      screen: dummyScreen('Progress'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={{width: 50, height: 50}} source={progressIcon}  />)
      }
    },
    Faqs: {
      screen: dummyScreen('Faqs'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={{width: 50, height: 50}} source={faqsIcon}  />)
      }
    },
    Settings: {
      screen: dummyScreen('Settings'),
      navigationOptions: {
        tabBarIcon: () => (<Image style={{width: 50, height: 50}} source={settingsIcon}  />)
      }
    },
  },
  {
    tabBarOptions: {
      showLabel: false,
      borderTopColor: 'transparent',
      style: {
        borderTopWidth: 0,
        paddingBottom: 10
      }
    }
  });

export default createAppContainer(TabNavigator);
