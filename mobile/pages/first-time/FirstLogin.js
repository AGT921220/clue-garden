import React from 'react';
import { connect } from 'react-redux';
import { AsyncStorage, Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View, ImageBackground } from 'react-native';
import { scale, moderateScale } from 'react-native-size-matters';
import { AuthCreators, ErrorCreators, AppError, RoutingCreators } from '@clue-garden/core';
import * as Facebook from 'expo-facebook';
import * as Google from 'expo-google-app-auth';
import * as AppAuth from 'expo-app-auth';
import * as AuthSession from 'expo-auth-session';
import * as Linking from 'expo-linking';

import Button from '../../components/Button';
import FieldWrapper from '../../components/FieldWrapper';
import { environment as env } from '../../environment';
import Input from '../../components/Input';
import Icon from '../../components/Icon';
import ButtonRow from '../login/login-form/ButtonRow';

import { translate as t } from '../../intl';
import { Colors, Fonts } from '../../constants';
import background from '../../assets/login-background.png';
import loginLogo from '../../assets/login-logo.png';
import formDefinition from '../login/formDefinition';


const FirstLogin = ({ dispatch,  errors,}) => {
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



  const SignUp = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'SignUpFirstTime' }));
  });



  return (
    <ImageBackground
      source={background}
      style={styles.background}
    >
    <SafeAreaView style={styles.self}>
    <KeyboardAvoidingView behavior="position" contentContainerStyle={styles.topCol}>
    
    <Text style={styles.title}>{t('First things first:')}</Text>

    <View style={styles.container}>
        <Text style={styles.createText}>{t('Create an account:')}</Text>
        <FieldWrapper >
            <Input
            style={[styles.input, { marginBottom: scale(20) }]}
            //   onChangeText={ setPassword(event.target.value)}
            //   onBlurText={onBlur('email')}
            placeholder={t('Email address')}
            keyboardType="email-address"
            />
        </FieldWrapper>

      <FieldWrapper >
        <Input
          style={[styles.input, { marginBottom: 15 }]}
          secure
        //   onChangeText={ setEmail(event) {=> event.target.value);}
        //   onBlurText={onBlur('password')}
          placeholder={t('Password')}
        />
      </FieldWrapper>


      <View style={styles.buttonContainer}>
            <Button  onPress={loginWithFacebook} style={styles.socialBtn}>
                <Icon name="facebook-f" size={scale(18)} color={Colors.WHITE} />
            </Button>
            <Button  onPress={loginWithGoogle} style={styles.socialBtn}>
                <Icon name="google" size={scale(18)} color={Colors.WHITE} />
            </Button>
            <Button type="primary" onPress={SignUp}>
                <Text style={styles.loginBtn}>{t('Continue')}</Text>
            </Button>
        </View>

    </View>
    </KeyboardAvoidingView>

    <View style={styles.row}>
          <Text style={styles.dontHaveAccount}>{t('Already have an account?')}</Text>
          <Button style={styles.registerButton} onPress={loginWithEmailPassword}>
            <Text style={styles.register}>{t('Login')}</Text>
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
    alignItems: 'center',
  },
  topCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  container: {
    marginHorizontal: scale(30)
  },
  createText: {
      color:Colors.WHITE,
      marginVertical: scale(5)
  },
  background: {
    width: '100%',
    height: '100%'
  },
  input:{
    backgroundColor: Colors.WHITE_OPACITY,
  },
  logo: {
    height: scale(80),
    width: scale(80),
    marginTop: scale(64),
    marginBottom: scale(64),
    alignSelf: 'center'
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(30),
    textAlign: 'left',
    marginHorizontal: scale(40),
    marginTop: scale(50),
    marginBottom: scale(100),
  },
  row: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(36),
  },
  dontHaveAccount: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: moderateScale(16)
  },
  registerButton: {
    paddingVertical: scale(2),
    paddingHorizontal: scale(12),
    marginTop: scale(8),
    backgroundColor: Colors.WHITE,
    height: scale(36),
    width: scale(120),
    maxWidth: '100%',
  },
  register: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: scale(12)
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch'
  },
  socialBtn: {
    backgroundColor: 'transparent',
    borderColor: Colors.WHITE,
    borderWidth: 1,
    height: scale(36),
    width: scale(36),
  },
  loginBtn: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: scale(14),
  }
});


export default connect(null, dispatch => ({ dispatch }))(formDefinition(FirstLogin));

