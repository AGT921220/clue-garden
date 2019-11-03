import React from 'react';
import { connect } from 'react-redux';
import { Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { scale, moderateScale } from 'react-native-size-matters';
import { AuthCreators, ErrorCreators, AppError } from '@clue-garden/core';
import * as Facebook from 'expo-facebook';
import * as Google from 'expo-google-app-auth';

import Button from '../components/Button';
import LoginForm from './login/LoginForm';
import { environment as env } from '../environment';
import { translate as t } from '../intl';
import { Colors, Fonts } from '../constants';

const Login = ({ dispatch }) => {
  const loginWithEmailPassword = React.useCallback(val => {
    dispatch(AuthCreators.requestAuthEmailPassword(val));
  }, [dispatch]);

  const loginWithFacebook = React.useCallback(() => {
    Facebook
      .logInWithReadPermissionsAsync(env.facebookAppId, { permissions: ['public_profile', 'email'] })
      .then(({ type, token }) => {
        if (type === 'success') {
          dispatch(AuthCreators.requestAuthFacebook({ token: [token] }));
        }
      })
      .catch(() => {
        dispatch(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      });
  }, [dispatch]);

  const loginWithGoogle = React.useCallback(() => {
    Google
      .logInAsync({
        expoClientId: env.googleWebClientId,
        androidClientId: env.googleAndroidClientId,
        iosClientId: env.googleIosClientId,
        scopes: ['profile', 'email']
      })
      .then(({ type, idToken, accessToken }) => {
        if (type === 'success') {
          dispatch(AuthCreators.requestAuthGoogle({ token: [idToken, accessToken] }));
        }
      })
      .catch(() => {
        dispatch(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      });
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.self}>
      <KeyboardAvoidingView behavior="position" contentContainerStyle={styles.topCol}>
        <Image
          style={styles.logo}
          source={{ uri: 'https://via.placeholder.com/300.png/09f/fff?text=APP+LOGO+HERE' }}
          resizeMode="contain"
        />

        <LoginForm
          onPressEmail={loginWithEmailPassword}
          onPressFacebook={loginWithFacebook}
          onPressForgotPassword={() => alert('Hey Dory')}
          onPressGoogle={loginWithGoogle}
        />
      </KeyboardAvoidingView>

      <View style={styles.row}>
        <Text style={styles.dontHaveAccount}>{t('don\'t have an account?')}</Text>
        <Button type="flat" onPress={() => alert('Register')}>
          <Text style={styles.register}>{t('Register Here')}</Text>
        </Button>
      </View>
    </SafeAreaView>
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
  logo: {
    height: scale(128),
    width: scale(128),
    marginTop: scale(86),
    marginBottom: scale(64),
    alignSelf: 'center'
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: scale(36),
  },
  dontHaveAccount: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: moderateScale(14)
  },
  register: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: moderateScale(14)
  },
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(Login);
