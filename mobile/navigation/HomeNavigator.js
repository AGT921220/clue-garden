
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import Home from '../pages/Home';
import ChallengeDetail from '../pages/ChallengeDetail';
import ChallengeAccepted from '../pages/ChallengeAccepted';

const HomeNavigator = createStackNavigator({
  Home: {
    screen: Home,
    path: 'home'
  },
  ChallengeDetail: {
    screen: ChallengeDetail,
    path: 'challenge-detail/:topic'
  },
  Challenge: {
    screen: ChallengeAccepted,
    path: 'challenge-accepted',
    navigationOptions: {
      gesturesEnabled: false,
    }
  },
}, {
  initialRouteName: 'Home',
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

export default HomeNavigator;
