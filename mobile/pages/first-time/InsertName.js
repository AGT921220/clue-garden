import React, { useState } from 'react';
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
import logo from '../../assets/login-logo.png';

const InsertName = ({ dispatch }) => {
  const [name, setName] = React.useState('');

  const [isReady, setIsReady] = useState(false);

  const signup = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Welcome', params: { name: name } }));
  });

  if (!isReady) {
    AsyncStorage.setItem('hasRun', 'true').then( () => {
      setIsReady(true);
    })
  }

  return isReady ? (
    <ImageBackground
      source={background}
      style={styles.background}
    >
      <SafeAreaView style={styles.self}>
        <KeyboardAvoidingView behavior="position">

          <Image
            style={styles.logo}
            source={logo}
            resizeMode="contain"
          />

          <Text style={styles.title}>{t('Hi!')}</Text>

          <Text style={styles.subTitle}>{t('What\'s your name?')}</Text>
          <Input
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder={t('Name')}
            keyboardType="name"
          />

          <Button onPress={signup} style={styles.nextButton}>
            <Text style={styles.btnText}>{t('Next')}</Text>
          </Button>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  )
    : null;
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
  input: {
    width: '75%',
    alignSelf: 'center',
    backgroundColor: Colors.WHITE_OPACITY,
    borderRadius: scale(32),
    marginVertical: scale(5),
  },

  logo: {
    height: scale(80),
    width: scale(80),
    marginTop: scale(50),
    alignSelf: 'center'
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(32),
    textAlign: 'center',
    marginBottom: scale(32),
    marginLeft: scale(32)
  },
  subTitle: {
    color: Colors.WHITE,
    textAlign: 'center',
    fontSize: scale(24),
    marginTop: scale(30),
    marginBottom: scale(5)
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

export default connect(null, mapDispatchToProps)(InsertName);
