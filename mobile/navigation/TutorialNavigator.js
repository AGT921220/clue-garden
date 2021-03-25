
import { createStackNavigator } from 'react-navigation-stack';

import Tutorial from '../pages/Tutorial';
import TutorialCarousel from '../pages/TutorialCarousel';

const TutorialNavigator = createStackNavigator({
  TutorialIntro: {
    screen: Tutorial,
    path: 'tutorial-intro'
  },
  TutorialCarousel: {
    screen: TutorialCarousel,
    path: 'tutorial-carousel'
  },
}, {
  initialRouteName: 'TutorialIntro',
  borderTopColor: 'transparent',
  headerMode: 'none',
});

export default TutorialNavigator;
