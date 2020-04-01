import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { withNavigation } from 'react-navigation';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import homeIcon from '../assets/icons/home-icon.png';
import homeIconWhite from '../assets/icons/home-icon-white.png';
import aboutIcon from '../assets/icons/about-icon.png';
import aboutIconWhite from '../assets/icons/about-icon-white.png';
import faqsIcon from '../assets/icons/faqs-icon.png';
import faqsIconWhite from '../assets/icons/faqs-icon-white.png';
import settingsIcon from '../assets/icons/settings-icon.png';
import settingsIconWhite from '../assets/icons/settings-icon-white.png';

const normalIcons = {
  home: homeIcon,
  about: aboutIcon,
  faqs: faqsIcon,
  settings: settingsIcon,
}

const whiteIcons = {
  home: homeIconWhite,
  about: aboutIconWhite,
  faqs: faqsIconWhite,
  settings: settingsIconWhite,
}

const BottomTabIcon = ({ type, navigation }) => {
  const pathAndParams = navigation.router.getPathAndParamsForState(navigation.state) || {}
  const isInChallenge = pathAndParams.path === 'Home/challenge-accepted';

  return (
    <Image
      resizeMode="contain"
      style={isInChallenge ? styles.iconWhite : styles.icon}
      source={isInChallenge ? whiteIcons[type] : normalIcons[type]}
    />
  );
}

const styles = StyleSheet.create({
  icon: {
    height: scale(64),
    width: scale(64),
    position: 'relative',
    top: scale(15)
  },
  iconWhite: {
    height: scale(36),
    width: scale(36),
    position: 'relative',
    top: scale(15)
  },
});

BottomTabIcon.defaultProps = {
  style: {},
};

BottomTabIcon.propTypes = {
  type: PropTypes.string.isRequired,
  navigation: PropTypes.object.isRequired,
};

export default withNavigation(BottomTabIcon);
