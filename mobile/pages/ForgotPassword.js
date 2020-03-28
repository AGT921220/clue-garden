import React from 'react';
import { connect } from 'react-redux';
import { Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View, ImageBackground } from 'react-native';
import { scale } from 'react-native-size-matters';
import { AuthCreators, RoutingCreators } from '@clue-garden/core';
import { Linking } from 'expo';

import Button from '../components/Button';
import Input from '../components/Input';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import background from '../assets/login-background.png';
import loginLogo from '../assets/login-logo.png';
import exitIcon from '../assets/icons/drawer/times.png';

const ForgotPassword = ({ dispatch }) => {
  const [email, setEmail] = React.useState('');

  const cancel = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  const recover = React.useCallback(() => {
    dispatch(AuthCreators.requestResetPass({ email, url: Linking.makeUrl('/login') }));
  }, [email, dispatch]);

  return (
    <ImageBackground
      source={background}
      style={styles.background}
    >
      <SafeAreaView style={styles.self}>
        <KeyboardAvoidingView behavior="position">
          <View style={styles.topBar}>
            <Button type="flat" onPress={cancel}>
              <Image resizeMode="contain" style={styles.exit} source={exitIcon} />
            </Button>
          </View>

          <Image
            style={styles.logo}
            source={loginLogo}
            resizeMode="contain"
          />

          <Input
            style={{ marginBottom: scale(24), marginHorizontal: scale(64) }}
            value={email}
            onChangeText={setEmail}
            placeholder={t('Email')}
            keyboardType="email-address"
          />

          <Button type="primary" onPress={recover} style={{ marginHorizontal: scale(64) }}>
            <Text style={styles.btnText}>{t('Send recovery email')}</Text>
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
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  background: {
    width: '100%',
    height: '100%'
  },
  exit: {
    width: scale(20),
    height: scale(20),
  },
  topBar: {
    height: scale(56),
    width: '100%',
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  logo: {
    height: scale(128),
    width: scale(128),
    marginTop: scale(22),
    marginBottom: scale(64),
    alignSelf: 'center'
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  }
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(null, mapDispatchToProps)(ForgotPassword);
