import React, { useState } from 'react';
import { connect } from 'react-redux';
import { AsyncStorage, Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View, ImageBackground } from 'react-native';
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

const Login = ({ dispatch, navigation }) => {

    const [firstTime, setFirstTime] = useState(true);

    const isFisrtTime = navigation.getParam('firstTime');

    const [isReady, setIsReady] = useState(false);

    const [firstTimeEmail, setFirstTimeEmail] = useState('');

    const [firstTimePassword, setFirstTimePassword] = useState('');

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
            console.log({ e })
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
        dispatch(RoutingCreators.navigate({ route: 'Signup',params:{name:navigation.getParam('name')} }));
    });
    const login = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'Login', params: { name: navigation.getParam('name'), firstTime: false } }));
    });

    const firstSignup = React.useCallback((a) => {
        dispatch(RoutingCreators.navigate({ route: 'FirstSignup', params: { email: firstTimeEmail, password: firstTimePassword, name: navigation.getParam('name') } }));
    });

    var hasRun;

    AsyncStorage.getItem('hasRun').then((result) => {
        hasRun = result;
        setIsReady(true);

        if (!hasRun) dispatch(RoutingCreators.navigate({ route: 'InsertName' }));
    })

    if (!isReady) {
        return null;
    }
    else {
        return !isFisrtTime ?
            (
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
                                // firstTime={navigation.getParam('firstTime')}
                                // firstName={firstName}
                            />
                        </KeyboardAvoidingView>
                        <View style={styles.row}>
                            <Text style={styles.dontHaveAccount}>{t('Don\'t have an account?')}</Text>
                            <Button style={styles.registerButton} onPress={signup}>
                                <Text style={styles.register}>{t('Register')}</Text>
                            </Button>
                        </View>
                    </SafeAreaView>
                </ImageBackground>
            )
            :
            (<ImageBackground
                source={background}
                style={styles.background}
            >
                <SafeAreaView style={styles.self}>
                    <Text style={styles.firstThings}>{t('First things first:')}</Text>
                    <LoginForm
                        onPressEmail={loginWithEmailPassword}
                        onPressFacebook={loginWithFacebook}
                        onPressGoogle={loginWithGoogle}
                        firstTime={isFisrtTime}
                        loginFirstTime={firstSignup}
                        login={login}
                        onChangeEmail={setFirstTimeEmail}
                        onChangePassword={setFirstTimePassword}
                    />
                </SafeAreaView>
            </ImageBackground>);
    }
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
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: scale(20),
        textAlign: 'center',
        marginBottom: scale(16)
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
    firstThings: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(30),
        textAlign: 'left',
        marginHorizontal: scale(40),
        marginTop: scale(50),
        paddingBottom: scale(80)
    },
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(Login);
