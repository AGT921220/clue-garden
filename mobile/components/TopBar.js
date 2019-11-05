import React from 'react';
import { Image, SafeAreaView, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';

import hamburger from '../assets/icons/hamburger.png';
import appLogoH from '../assets/app_logo_h.png';
import profile from '../assets/icons/profile.png';

const TopBar = () => {
  return (
    <SafeAreaView style={styles.self}>
      <Image style={styles.hamburger} source={hamburger} resizeMode="contain" />
      <Image style={styles.appLogo} source={appLogoH} resizeMode="contain" />
      <Image style={styles.profile} source={profile} resizeMode="contain" />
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

export default TopBar;
