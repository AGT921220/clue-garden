import React from 'react';
import { connect } from 'react-redux';
import { Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View, ImageBackground } from 'react-native';
import { scale, moderateScale } from 'react-native-size-matters';
import { AuthCreators, ErrorCreators, AppError, RoutingCreators } from '@clue-garden/core';
import * as Facebook from 'expo-facebook';
import * as Google from 'expo-google-app-auth';
import * as AppAuth from 'expo-app-auth';
import * as AuthSession from 'expo-auth-session';
import * as Linking from 'expo-linking';

import Button from '../components/Button';
import LoginForm from './login/LoginForm';
import { environment as env } from '../environment';
import { translate as t } from '../intl';
import { Colors, Fonts } from '../constants';
import background from '../assets/login-background.png';
import loginLogo from '../assets/login-logo.png';

const Login = ({ dispatch }) => {
  const loginWithEmailPassword = React.useCallback(val => {
    dispatch(AuthCreators.requestAuthEmailPassword(val));
  }, [dispatch]);

  const loginWithFacebook = React.useCallback(async () => {
    try {
      await Facebook.initializeAsync(env.facebookAppId)
      const { type, token } = await Facebook.logInWithReadPermissionsAsync(env.facebookAppId, { permissions: ['public_profile', 'email'] })
      if (type === 'success') {
        dispatch(AuthCreators.requestAuthFacebook({ token: [token] }));
      }
    } catch (e) {
      console.log({e})
      // dispatch(ErrorCreators.error(new AppError(e.message)));
      dispatch(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    }
  }, [dispatch]);

  const loginWithGoogle = React.useCallback(() => {
    Google
      .logInAsync({
        redirectUrl: 'com.cluegarden.app:/oauth2redirect/google',
        expoClientId: env.googleWebClientId,
        androidClientId: env.googleAndroidClientId,
        androidStandaloneAppClientId: env.googleAndroidClientId,
        iosClientId: env.googleIosClientId,
        iosStandaloneAppClientId: env.googleIosClientId,
        scopes: ['profile', 'email']
      })
      .then(({ type, idToken, accessToken }) => {
        if (type === 'success') {
          dispatch(AuthCreators.requestAuthGoogle({ token: [idToken, accessToken] }));
        }
      })
      .catch((e) => {
        // dispatch(ErrorCreators.error(new AppError(e.message)));
        dispatch(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      });
  }, [dispatch]);

  const resetPassword = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'ForgotPassword' }));
  }, [dispatch]);

  const signup = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Signup' }));
  });

  return (
    <ImageBackground
      source={background}
      style={styles.background}
    >
      <SafeAreaView style={styles.self}>
        <KeyboardAvoidingView behavior="position" contentContainerStyle={styles.topCol}>
          <Image
            style={styles.logo}
            source={loginLogo}
            resizeMode="contain"
          />

          <Text style={styles.title}>{t('Log in to ClueGarden')}</Text>

          <LoginForm
            onPressEmail={loginWithEmailPassword}
            onPressFacebook={loginWithFacebook}
            onPressForgotPassword={resetPassword}
            onPressGoogle={loginWithGoogle}
          />
        </KeyboardAvoidingView>

        <View style={styles.row}>
          <Text style={styles.dontHaveAccount}>{t('Don\'t have an account?')}</Text>
          <Button type="primary" style={styles.registerButton} onPress={signup}>
            <Text style={styles.register}>{t('Register Here')}</Text>
          </Button>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
  topCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch'
  },
  background: {
    width: '100%',
    height: '100%'
  },
  logo: {
    height: scale(80),
    width: scale(80),
    marginTop: scale(64),
    marginBottom: scale(64),
    alignSelf: 'center'
  },
  title: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
    textAlign: 'center',
    marginBottom: scale(32)
  },
  row: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(36),
  },
  dontHaveAccount: {
    color: Colors.DARKER_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: moderateScale(16)
  },
  registerButton: {
    minWidth: 'auto',
    paddingVertical: scale(2),
    paddingHorizontal: scale(12),
    marginTop: scale(8)
  },
  register: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: moderateScale(12)
  },
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(Login);
