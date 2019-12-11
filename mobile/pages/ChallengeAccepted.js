import React from 'react';
import { Text, ScrollView, View, StyleSheet, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { challengesSelectors, ChallengesCreators, RoutingCreators } from '@clue-garden/core';

import Button from '../components/Button';
import { Colors, Fonts, Dimen } from '../constants';
import { translate as t } from '../intl';
import TopBar from '../components/TopBar';

const ChallengeAccepted = ({ challenge, dispatch, navigation }) => {
  const complete = React.useCallback(() => {
    dispatch(ChallengesCreators.requestFinishChallenge());
  }, [dispatch]);

  const cancel = React.useCallback(() => {
    dispatch(ChallengesCreators.requestCancelChallenge());
  }, [dispatch]);

  return (
    <LinearGradient colors={[Colors.BG_BLUE, Colors.BG_LIGHT_BLUE]}>
      <TopBar invertColors />
      <ScrollView contentContainerStyle={styles.self} keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
        <View style={styles.info}>
          <Text style={styles.title}>{t(challenge.topic)}</Text>
          <Text style={styles.description}>{t(challenge.description)}</Text>

          <Text style={styles.tip}><Text style={styles.tipPrompt}>{t('tip')}: </Text>{t(challenge.tip)}</Text>
        </View>

        <Button style={styles.complete} type="secondary" onPress={complete}>
          <Text style={styles.btnText}>{t('i\'ve completed this challenge')}</Text>
        </Button>

        <View style={styles.row}>
          <Button type="flat" style={{ paddingHorizontal: 0, marginLeft: scale(4) }} onPress={cancel}>
            <Text style={styles.altBtnText}>{t('or cancel')}</Text>
          </Button>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingHorizontal: scale(8),
    alignItems: 'center',
    minHeight: Dimensions.get('window').height
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: scale(34),
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(36),
    marginBottom: scale(16),
  },
  description: {
    color: Colors.WHITE,
    fontFamily: Fonts.LIGHT,
    fontSize: scale(36),
    marginHorizontal: scale(36),
    marginBottom: scale(32),
    textAlign: 'center',
  },
  tipPrompt: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(18),
  },
  tip: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(18),
    textAlign: 'center',
  },
  btnText: {
    color: Colors.TEXT_BLUE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(18),
  },
  row: {
    marginBottom: scale(200),
  },
  complete: {
    marginTop: scale(50),
    marginBottom: scale(20),
  },
  altBtnText: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

const mapStateToProps = state => ({
  challenge: challengesSelectors.selectActiveChallenge(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeAccepted);
