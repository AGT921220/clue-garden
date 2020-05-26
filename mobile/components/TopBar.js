import React from 'react';
import PropTypes from 'prop-types';
import { Image, SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native';
import { scale } from 'react-native-size-matters';
import { connect } from 'react-redux';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';
import { withNavigation } from 'react-navigation';

import hamburger from '../assets/icons/hamburger.png';
import appLogoH from '../assets/app_logo_h.png';
import appLogoInverted from '../assets/logo-inverted.png';
import UserIcon from './top-bar/UserIcon';
import { Colors } from '../constants';

const TopBar = ({ invertColors, hideLogo, hideUserIcon, level, navigation, onlyLogo, dispatch, withoutHomeRedirect }) => {
  const openHamburger = React.useCallback(() => {
    navigation.openDrawer();
  }, [navigation]);

  const goToProfile = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Profile' }));
  }, [dispatch]);

  const goToHome = React.useCallback(() => {
    if (withoutHomeRedirect) return;
    dispatch(RoutingCreators.navigate({ route: 'Home' }));
  }, [dispatch, withoutHomeRedirect]);

  return (
    <SafeAreaView style={styles.self}>
      <TouchableOpacity
        disabled={onlyLogo}
        style={[
          { padding: scale(8) },
          hideLogo ? { paddingTop: scale(52)} : null,
          onlyLogo ? { opacity: 0 } : null
        ]}
        onPress={openHamburger}
      >
        <Image
          style={[
            styles.hamburger,
            invertColors ? { tintColor: Colors.WHITE } : {}
          ]}
          source={hamburger}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <TouchableOpacity
        disabled={onlyLogo || hideUserIcon}
        style={[styles.appLogoWrapper, hideLogo ? { opacity: 0, height: 0 } : {}]}
        onPress={goToHome}
      >
        <Image
          style={styles.appLogo}
          source={invertColors ? appLogoInverted : appLogoH}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <TouchableOpacity style={onlyLogo || hideUserIcon ? { opacity: 0 } : null}>
        <UserIcon
          level={level}
          height={scale(35)}
          width={scale(35)}
          style={[{ marginRight: scale(16) }, hideLogo ? { paddingTop: scale(40)} : null]}
          invertColors={invertColors}
          onPress={goToProfile}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: scale(10),
  },
  hamburger: {
    height: scale(20),
    width: scale(20),
    marginLeft: scale(24)
  },
  appLogoWrapper: {
    width: '40%',
    marginTop: scale(10),
  },
  appLogo: {
    height: scale(64),
    width: '100%',
  },
});

TopBar.propTypes = {
  invertColors: PropTypes.bool,
  hideLogo: PropTypes.bool,
  hideUserIcon: PropTypes.bool,
  level: PropTypes.number,
  navigation: PropTypes.object.isRequired,
  withoutHomeRedirect: PropTypes.bool,
};

TopBar.defaultProps = {
  invertColors: false,
  hideLogo: false,
  hideUserIcon: false,
  withoutHomeRedirect: false,
};

const mapStateToProps = state => ({
  level: levelSelectors.selectCurrentLevel(state),
});

export default connect(mapStateToProps, dispatch => ({ dispatch }))(withNavigation(TopBar));
