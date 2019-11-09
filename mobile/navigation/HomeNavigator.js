
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import Home from '../pages/Home';
import ChallengeDetail from '../pages/ChallengeDetail';

const HomeNavigator = createStackNavigator({
  Home: {
    screen: Home,
    path: 'home'
  },
  ChallengeDetail: {
    screen: ChallengeDetail,
    path: 'challenge-detail/:topic'
  },
}, {
  initialRouteName: 'Home',
  borderTopColor: 'transparent',
  headerMode: 'none',
  cardStyle: {
    borderTopWidth: 0,
    backgroundColor: Colors.BG_BEIGE,
    paddingBottom: 0,
  }
});

export default HomeNavigator;
