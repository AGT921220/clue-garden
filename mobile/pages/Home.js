import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { RoutingCreators, topicsSelectors } from '@clue-garden/core';

import Roulette from './home/Roulette';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const Home = ({ dispatch, topics }) => {
  const goToChallenge = React.useCallback(topic => {
    dispatch(RoutingCreators.navigate({ route: 'ChallengeDetail', params: { topic } }));
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <SafeAreaView style={styles.self}>
        <Text style={styles.welcome}>{t('choose a challenge')}</Text>
        <Roulette
          width={Dimensions.get('screen').width - 30}
          items={topics}
          onPress={goToChallenge}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%'
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  welcome: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: scale(32)
  }
});

const mapStateToProps = state => ({
  topics: topicsSelectors.selectTopics(state),
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapStateToProps, mapDispatchToProps)(Home);
