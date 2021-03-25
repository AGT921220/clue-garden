
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import ProgressTracker from '../pages/ProgressTracker';
import Journal from '../pages/Journal';
import ProfileNavigator from './ProfileNavigator';

const ProgressNavigator = createStackNavigator({
  Progress: {
    screen: ProgressTracker,
    path: 'progress-tracker'
  },
  Journal: {
    screen: Journal,
    path: 'journal'
  },
    Profile: {
        screen: ProfileNavigator,
        path: 'profile'
    },
}, {
  initialRouteName: 'Progress',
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

export default ProgressNavigator;
