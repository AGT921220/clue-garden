import React from 'react';
import { Dimensions, Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { connect } from 'react-redux';
import { challengesSelectors, ChallengesCreators, RoutingCreators, progressSelectors } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';

import Carousel from './challenge-detail/Carousel';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Fonts } from '../constants';
import ChallengeDetailHeader from './challenge-detail/ChallengeDetailHeader';
import { translate as t } from '../intl';

const ChallengeDetail = ({ challenge, dispatch, progress: { done, total } }) => {
  const goToChallenge = React.useCallback(() => {
    dispatch(ChallengesCreators.requestStartChallenge({ id: challenge.id }));
  }, [dispatch]);

  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar hideLogo />
      <ChallengeDetailHeader goBack={goBack} topic={challenge.topic} done={done} total={total} />
      <Carousel data={challenge.quotes} />
      <View style={styles.row}>
        <Button type="primary" style={styles.btn} onPress={goToChallenge}>
          <Text style={styles.btnTextPrimary}>{t('accept challenge')}</Text>
        </Button>
        <Button type="outline" style={styles.btn} onPress={goBack}>
          <Text style={styles.btnTextSecondary}>{t('choose another')}</Text>
        </Button>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    paddingHorizontal: scale(16),
    paddingVertical: scale(32),
  },
  btn: {
    minWidth: 0,
    width: Dimensions.get('window').width / 2 - scale(20),
  },
  btnTextPrimary: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
  },
  btnTextSecondary: {
    color: Colors.BTN_PRIMARY,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
  },
});

const mapStateToProps = (state, props) => ({
  challenge: challengesSelectors.makeSelectNextChallenge()(state, props),
  progress: progressSelectors.makeSelectProgressForTopic()(state, props),
});

const mapDispatchToProps = dispatch => ({ dispatch });
 
export default connect(mapStateToProps, mapDispatchToProps)(ChallengeDetail);
