import React from 'react';
import { Text, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { challengesSelectors, ChallengesCreators } from '@clue-garden/core';

import Button from '../components/Button';
import ProgressIcon from '../components/ProgressIcon';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';

const ChallengeAccepted = ({ challenge, dispatch }) => {
  const complete = React.useCallback(() => {
    dispatch(ChallengesCreators.requestFinishChallenge());
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.BG_BLUE, Colors.BG_LIGHT_BLUE]}>
      <ScrollView contentContainerStyle={{ flex: 1 }} keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
        <SafeAreaView style={styles.self}>
          <View style={styles.info}>
            <Text style={styles.title}>{t(challenge.topic)}</Text>
            <Text style={styles.description}>{t(challenge.description)}</Text>
            
            <Text style={styles.tip}><Text style={styles.tipPrompt}>{t('tip')}: </Text>{t(challenge.tip)}</Text>
          </View>

          <Button type="secondary" onPress={complete}>
            <Text style={styles.btnText}>{t('i\'ve completed this challenge')}</Text>
          </Button>

          <ProgressIcon
            color={Colors.BTN_PRIMARY}
            height={scale(76)}
            strokeWidth={1}
            width={scale(76)}
          />
        </SafeAreaView>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: scale(64),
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
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'baseline',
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
});

const mapStateToProps = state => ({
  challenge: challengesSelectors.selectActiveChallenge(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeAccepted);
