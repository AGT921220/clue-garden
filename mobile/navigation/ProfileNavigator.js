
import { createStackNavigator } from 'react-navigation-stack';

import UserProfile from '../pages/UserProfile';
import EditProfile from '../pages/EditProfile';

const ProfileNavigator = createStackNavigator({
  UserProfile: {
    screen: UserProfile,
    path: 'user-profile'
  },
  EditProfile: {
    screen: EditProfile,
    path: 'edit-profile'
  },
}, {
  initialRouteName: 'UserProfile',
  borderTopColor: 'transparent',
  headerMode: 'none',
});

export default ProfileNavigator;
