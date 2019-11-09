import React from 'react';
import { Image, SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import { connect } from 'react-redux';
import { AuthCreators } from '@clue-garden/core';

import hamburger from '../assets/icons/hamburger.png';
import appLogoH from '../assets/app_logo_h.png';
import profile from '../assets/icons/profile.png';

const TopBar = ({ dispatch, hideLogo }) => {
  const logout = React.useCallback(() => {
    dispatch(AuthCreators.requestLogout());
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.self}>
      <Image style={styles.hamburger} source={hamburger} resizeMode="contain" />
      <Image style={[styles.appLogo, hideLogo ? { opacity: 0 } : {}]} source={appLogoH} resizeMode="contain" />
      <TouchableOpacity onPress={logout}>
        <Image style={styles.profile} source={profile} resizeMode="contain" />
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
    paddingTop: scale(20),
  },
  hamburger: {
    height: scale(20),
    width: scale(20),
    marginLeft: scale(24)
  },
  appLogo: {
    height: scale(64),
    width: '50%',
    marginTop: scale(52)
  },
  profile: {
    height: scale(35),
    width: scale(35),
    marginRight: scale(16)
  },
});

TopBar.propTypes = {
  hideLogo: PropTypes.bool,
};

TopBar.defaultProps = {
  hideLogo: false,
};

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(TopBar);
