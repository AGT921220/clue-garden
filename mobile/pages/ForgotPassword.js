import React from 'react';
import { connect } from 'react-redux';
import { Image, KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { scale } from 'react-native-size-matters';
import { AuthCreators } from '@clue-garden/core';
import { Linking } from 'expo';

import Button from '../components/Button';
import Icon from '../components/Icon';
import Input from '../components/Input';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const ForgotPassword = ({ dispatch }) => {
  const [email, setEmail] = React.useState('');

  const cancel = React.useCallback(() => {
    dispatch(AuthCreators.cancelReset());
  }, [dispatch]);

  const recover = React.useCallback(() => {
    dispatch(AuthCreators.provideResetEmail({ email, url: Linking.makeUrl('/login') }));
  }, [email, dispatch]);

  return (
    <SafeAreaView style={styles.self}>
      <KeyboardAvoidingView behavior="position">
        <View style={styles.topBar}>
          <Button type="flat" onPress={cancel}>
            <Icon
              name="times"
              size={scale(32)}
              color={Colors.BTN_PRIMARY}
            />
          </Button>
        </View>

        <Image
          style={styles.logo}
          source={{ uri: 'https://via.placeholder.com/300.png/09f/fff?text=APP+LOGO+HERE' }}
          resizeMode="contain"
        />

        <Input
          style={{ marginBottom: scale(24), marginHorizontal: scale(64) }}
          value={email}
          onChangeText={setEmail}
          placeholder={t('email')}
          keyboardType="email-address"
        />

        <View style={styles.row}>
          <Button type="primary" onPress={recover}>
            <Text style={styles.btnText}>{t('send recovery email')}</Text>
          </Button>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: scale(64),
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  }
});

const mapDispatchToProps = dispatch => ({ dispatch })
 
export default connect(null, mapDispatchToProps)(ForgotPassword);
