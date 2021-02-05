import React from 'react';
import { ImageBackground, Keyboard, Text, View, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { ContactCreators, ErrorCreators, AppError } from '@clue-garden/core';

import background from '../assets/background.png';
import Button from '../components/Button';
import InputAccessoryView from '../components/InputAccessoryView';
import { KeyboardAvoidingViewAndroid, KeyboardAvoidingViewIos } from '../components/PlatformSpecificKeyboardAvoidingViews';
import LongTextInput from '../components/LongTextInput';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const ContactForm = ({ dispatch }) => {
  const inputAccessoryViewId = '731b7925-ac6a-4055-8721-c6b079cfc5ba';
  const [message, setMessage] = React.useState('');
  const [sent, setSent] = React.useState(false);

  const sendMessage = React.useCallback(() => {
    if (!message.length) {
      dispatch(ErrorCreators.error(new AppError('Please, write a message first')));
      return;
    }

    dispatch(ContactCreators.requestSendMessage({ message }));
    setSent(true);
  }, [dispatch, message, setMessage, setSent]);

  const resetForm = React.useCallback(() => {
    setMessage('');
    setSent(false);
  }, [setMessage, setSent]);

  const hideKeyboard = React.useCallback(() => {
    Keyboard.dismiss();
  }, [dispatch]);

  return (
    <ImageBackground style={styles.background} source={background} resizeMode="cover">
      <SafeAreaView style={{flex: 1}}>
        <TopBar invertColors />
        <ScrollView keyboardDismissMode="interactive" keyboardShouldPersistTaps="always">
          <KeyboardAvoidingViewIos behavior="height">
            <View style={styles.self}>
              <Text style={styles.at}>@</Text>
              <Text style={styles.welcome}>
                {t('Contact Us')}
              </Text>

              <View style={styles.reflectContainer}>
                <Text style={styles.reflectTitle}>{t('We’d love to hear from you')}</Text>
                <Text style={styles.reflectBody}>{t('Please tell us how we can assist you. We’ll get back to you as soon as possible.')}</Text>
              </View>

              <KeyboardAvoidingViewAndroid
                behavior="padding"
                style={{
                  height: scale(180),
                  alignSelf: 'stretch',
                }}
                contentContainerStyle={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  alignItems: 'stretch',
                  alignSelf: 'stretch',
                  height: scale(180),
                  width: '100%'
                }}
              >
                <LongTextInput
                  value={message}
                  onChangeText={setMessage}
                  editable={!sent}
                  inputAccessoryViewId={inputAccessoryViewId}
                />
              </KeyboardAvoidingViewAndroid>

              <View style={styles.row}>
                {
                  sent ?
                    <View style={styles.thankYouContainer}>
                      <Text style={styles.thankYou}>{t('Thank you for contacting us!')}</Text>
                      <Button type="outline" style={styles.outlineBtn} onPress={resetForm}>
                        <Text style={styles.outlineBtnText}>{t('Send us another message')}</Text>
                      </Button>
                    </View> :
                    <Button type="secondary" onPress={sendMessage}>
                      <Text style={styles.btnText}>{t('Submit')}</Text>
                    </Button>
                }
              </View>
            </View>
          </KeyboardAvoidingViewIos>
        </ScrollView>
      </SafeAreaView>

      <InputAccessoryView nativeId={inputAccessoryViewId} onPressDone={hideKeyboard} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
  },
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  at: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(60),
  },
  welcome: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: scale(16),
  },
  reflectContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignSelf: 'stretch',
      marginBottom: scale(4),
      marginTop: scale(40),
      marginHorizontal: scale(15),
      paddingHorizontal: scale(16),
  },
  reflectTitle: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(20),
  },
  reflectBody: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
      marginTop: scale(10),
  },
  row: {
    alignSelf: 'stretch',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: scale(30),
    marginBottom: 400,
  },
  btnText: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
  },
  thankYouContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thankYou: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(16),
    marginBottom: scale(16),
  },
  outlineBtn: {
    borderColor: Colors.WHITE,
    paddingHorizontal: scale(16),
    marginBottom: scale(8),
  },
  outlineBtnText: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
  },
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(ContactForm);
