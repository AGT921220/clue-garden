
import { createStackNavigator } from 'react-navigation-stack';

import { Colors } from '../constants';

import ProgressTracker from '../pages/ProgressTracker';
import Journal from '../pages/Journal';

const ProgressNavigator = createStackNavigator({
  Progress: {
    screen: ProgressTracker,
    path: 'progress-tracker'
  },
  Journal: {
    screen: Journal,
    path: 'journal'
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
