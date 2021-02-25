import React from 'react'
import { connect } from 'react-redux';
import { Platform, KeyboardAvoidingView, SafeAreaView, ScrollView, StyleSheet, View, ImageBackground, Image, Text } from 'react-native';
import { scale } from 'react-native-size-matters';
import { RoutingCreators } from '@clue-garden/core';

import { translate as t } from '../../intl';
import SignupForm from '../signup/SignupForm';
import background from '../../assets/login-background.png';
import { Colors, Fonts } from '../../constants';
import Button from '../../components/Button';
import exitIcon from '../../assets/icons/drawer/times.png';
import appLogoH from '../../assets/logo-white.png';

const FirstSignup = ({ dispatch, navigation }) => {

  const email = navigation.getParam('email');
  const password = navigation.getParam('password');
  const name = navigation.getParam('name');

  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  return (
    <ImageBackground
      source={background}
      style={styles.background}
    >
      <SafeAreaView style={styles.self}>
        <ScrollView keyboardDismissMode="interactive" keyboardShouldPersistTaps="always">
          <KeyboardAvoidingView behavior={Platform.select({ ios: "position", android: 'padding' })} contentContainerStyle={styles.topCol}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{t('Great, please share')}</Text>
              <Text style={styles.title}>{t('a few more details:')}</Text>
            </View>
            <SignupForm goBack={goBack} firstTimePassword={password} firstTimeMail={email} firstTimeName={name} firstTime={true} />
          </KeyboardAvoidingView>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
  topBar: {
    height: scale(56),
    width: '100%',
    paddingHorizontal: scale(8),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  logoContainer: {
    width: '40%',
  },
  appLogo: {
    height: scale(64),
    width: '100%',
  },
  topCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch'
  },
  exitContainer: {
    position: 'absolute',
    left: scale(20),
  },
  exit: {
    width: scale(14),
    height: scale(14),
  },
  background: {
    width: '100%',
    height: '100%'
  },
  titleContainer: {
    paddingBottom: scale(8),
    marginHorizontal: scale(20),
    marginTop: scale(40),
    marginBottom: scale(80),
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(24),
    textAlign: 'left',
    alignSelf: 'center'
  },
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(null, mapDispatchToProps)(FirstSignup);
