import React from 'react';
import { Image, SafeAreaView, StyleSheet } from 'react-native';

import appLogoH from '../assets/app_logo_h.png';

const TopBar = () => {
  return (
    <SafeAreaView style={styles.self}>
      <Image style={styles.appLogo} source={appLogoH} resizeMode="contain" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  appLogo: {
    height: 64,
    width: '50%',
    marginTop: 32
  }
});

export default TopBar;
