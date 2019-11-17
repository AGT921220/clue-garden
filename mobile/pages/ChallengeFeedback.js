import React, { Fragment } from 'react';
import { Image, ImageBackground, Text, TextInput, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { AppError, ErrorCreators, FeedbackCreators, RoutingCreators } from '@clue-garden/core';

import background from '../assets/feedback-background.png';
import textInputBackground from '../assets/text-input-bg.png';
import plusTen from '../assets/plus-ten.png';
import InputAccessoryView from './challenge-feedback/InputAccessoryView';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const ChallengeFeedback = ({ dispatch }) => {
  const inputAccessoryViewId = 'f019f5e4-91c9-4cf8-a87e-bfb4ae9365e0';
  const [feedback, setFeedback] = React.useState('');
  const [sent, setSent] = React.useState(false);

  const KeyboardAvoidingViewIos = Platform.select({
    ios: KeyboardAvoidingView,
    android: Fragment,
  });

  const KeyboardAvoidingViewAndroid = Platform.select({
    ios: Fragment,
    android: KeyboardAvoidingView,
  });

  const sendFeedback = React.useCallback(() => {
    if (feedback.length) {
      setSent(true);
      dispatch(FeedbackCreators.sendFeedback({ body: feedback }));
    } else {
      dispatch(ErrorCreators.error(new AppError('You cannot submit empty feedback')));
    }
  }, [feedback, dispatch]);

  const hideKeyboard = React.useCallback(() => {
    Keyboard.dismiss();
  }, [dispatch]);

  const skip = React.useCallback(() => {
    dispatch(FeedbackCreators.cancelFeedback());
  }, [dispatch]);

  const goToProgress = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Progress' }));
  }, [dispatch]);

  return (
    <ImageBackground style={styles.background} source={background} resizeMode="cover">
      <KeyboardAvoidingViewIos behavior="position">
        <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
          <TopBar invertColors />
          <SafeAreaView style={styles.self}>
            <Image
              style={styles.plusTen}
              source={plusTen}
              resizeMode="contain"
            />

            <Text style={styles.niceJob}>{t('nice job!')}</Text>

            <View style={styles.reflectContainer}>
              <Text style={styles.reflectTitle}>{t('reflect on this challenge')}</Text>
              <Text style={styles.reflectBody}>{t('please share any thoughts, suggestions or feedback about it')}</Text>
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
              }}
            >
              <ImageBackground
                style={styles.textInputContainer}
                source={textInputBackground}
                resizeMode="contain"
              >
                <TextInput
                  style={styles.textInput}
                  value={feedback}
                  onChangeText={setFeedback}
                  multiline
                  editable={!sent}
                  inputAccessoryViewID={inputAccessoryViewId}
                />
              </ImageBackground>
            </KeyboardAvoidingViewAndroid>

            {
              sent ?
                <>
                  <Text style={[styles.reflectTitle, { marginBottom: scale(16) }]}>{t('thanks!')}</Text>

                  <Button type="outline" style={styles.outlineBtn} onPress={goToProgress}>
                    <Text style={styles.altBtnText}>{t('view my progress')}</Text>
                  </Button>
                </> :
                <>
                  <Button type="secondary" onPress={sendFeedback}>
                    <Text style={styles.btnText}>{t('submit')}</Text>
                  </Button>

                  <View style={styles.row}>
                    <Text style={styles.altBtnText}>{t('or')}</Text>
                    <Button type="flat" style={{ paddingHorizontal: 0, marginLeft: scale(4) }} onPress={skip}>
                      <Text style={styles.altBtnText}>{t('skip')}</Text>
                    </Button>
                  </View>
                </>
            }
          </SafeAreaView>
        </ScrollView>
      </KeyboardAvoidingViewIos>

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
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  plusTen: {
    height: scale(64),
    width: scale(64),
    marginTop: scale(16),
    marginBottom: scale(8),
  },
  niceJob: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(32),
  },
  reflectContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignSelf: 'stretch',
    marginVertical: scale(16),
    paddingHorizontal: scale(16),
  },
  reflectTitle: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(28),
  },
  reflectBody: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  textInputContainer: {
    marginHorizontal: scale(16),
    marginTop: scale(8),
    marginBottom: scale(32),
    paddingHorizontal: scale(16),
    paddingVertical: scale(32),
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignSelf: 'stretch',
    height: scale(180),
  },
  textInput: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    flex: 1,
  },
  btnText: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  altBtnText: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  outlineBtn: {
    borderColor: Colors.WHITE,
    paddingHorizontal: scale(16),
    marginBottom: scale(8),
  },
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(null, mapDispatchToProps)(ChallengeFeedback);
