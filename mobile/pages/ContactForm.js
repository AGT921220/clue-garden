import React from 'react';
import { Dimensions, ImageBackground, Keyboard, Text, View, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { ContactCreators, ErrorCreators, AppError } from '@clue-garden/core';

import background from '../assets/feedback-background.png';
import Button from '../components/Button';
import InputAccessoryView from '../components/InputAccessoryView';
import { KeyboardAvoidingViewAndroid, KeyboardAvoidingViewIos } from '../components/PlatformSpecificKeyboardAvoidingViews';
import LongTextInput from '../components/LongTextInput';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const ContactForm = ({ dispatch }) => {
  const inputAccessoryViewId = '731b7925-ac6a-4055-8721-c6b079cfc5ba';
  const { height } = Dimensions.get('window');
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
        <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
          <KeyboardAvoidingViewIos behavior="position">
            <View style={styles.self}>
              <Text
                style={[
                  styles.welcome,
                  {
                    marginVertical: height < 600 ?
                      scale(8) :
                      scale(32),
                  }
                ]}
              >
                {t('How can we help you?')}
              </Text>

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
                />
              </KeyboardAvoidingViewAndroid>

              <View style={styles.row}>
                {
                  sent ?
                    <View style={styles.thankYouContainer}>
                      <Text style={styles.thankYou}>{t('Thank you for your time!')}</Text>
                      <Button type="outline" style={styles.outlineBtn} onPress={resetForm}>
                        <Text style={styles.outlineBtnText}>{t('Send us another message')}</Text>
                      </Button>
                    </View> :
                    <Button type="secondary" onPress={sendMessage}>
                      <Text style={styles.btnText}>{t('Send')}</Text>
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
  welcome: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  row: {
    alignSelf: 'stretch',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: scale(8),
  },
  btnText: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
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
    fontSize: scale(28),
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
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(ContactForm);
