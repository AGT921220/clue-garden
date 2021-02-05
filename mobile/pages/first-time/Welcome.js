import React from 'react';
import { connect } from 'react-redux';
import { Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View, ImageBackground, AsyncStorage } from 'react-native';
import { scale, moderateScale } from 'react-native-size-matters';
import { AuthCreators, RoutingCreators } from '@clue-garden/core';
import { Linking } from 'expo';

import Button from '../../components/Button';
import Input from '../../components/Input';
import { Colors, Fonts } from '../../constants';
import { translate as t } from '../../intl';
import background from '../../assets/login-background.png';
import logo from '../../assets/logo-and-name.png';

const Welcome = ({ dispatch, navigation }) => {
  const [name, setName] = React.useState('');

  const login = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Login', params: { name: navigation.getParam('name'), firstTime: true } }));
  });

  return (
    <ImageBackground
      source={background}
      style={styles.background}
    >
      <SafeAreaView style={styles.self}>
        <KeyboardAvoidingView behavior="position">
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{t('Welcome to')}</Text>
            <Image
              style={styles.logo}
              source={logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.text}>{t('An unbiased and research-based program for self-discovery.')}</Text>
          <Text style={styles.text}>{t('Challenge yourself for 365 days, grow through 18 levels, and develop 7 core qualities for a more authentic life.')}</Text>
          <Text style={styles.text}>{t('Use the app everyday, take it one challenge at a time, and have fun!')}</Text>
          <Button onPress={login} style={styles.nextButton}>
            <Text style={styles.btnText}>{t('Got it let\'s go')}</Text>
          </Button>
        </KeyboardAvoidingView>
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
  background: {
    width: '100%',
    height: '100%'
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start'
  },
  logo: {
    height: scale(180),
    width: scale(180),
    alignSelf: 'center',
    marginTop: 0
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(24),
    textAlign: 'center',
    marginLeft: scale(32),
    marginTop: scale(32),
    marginBottom: 0
  },
  text: {
    color: Colors.WHITE,
    textAlign: 'left',
    fontSize: scale(18),
    fontFamily: Fonts.REGULAR,
    marginVertical: scale(10),
    marginHorizontal: scale(47)
  },
  nextButton: {
    marginHorizontal: scale(58),
    marginVertical: scale(40),
    paddingVertical: scale(8),
    backgroundColor: Colors.WHITE,
  },
  btnText: {
    color: Colors.BTN_PRIMARY,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
  },
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(null, mapDispatchToProps)(Welcome);