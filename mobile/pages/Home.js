import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { RoutingCreators, topicsSelectors, challengesSelectors, progressSelectors } from '@clue-garden/core';

import Roulette from './home/Roulette';
import TopBar from '../components/TopBar';
import Button from '../components/Button';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const Home = ({ dispatch, topics, activeChallenge, progressPerTopic }) => {
  const { height, width } = Dimensions.get('window');
  const rouletteWidth = height < 800 ? height / 2.5 - scale(30) : width - scale(30);

  React.useEffect(() => {
    if (activeChallenge) {
      dispatch(RoutingCreators.resetStack({ route: 'Challenge' }));
    }
  }, [])

  const goToChallenge = React.useCallback(topic => {
    dispatch(RoutingCreators.navigate({ route: 'ChallengeDetail', params: { topic } }));
  }, [dispatch]);

  const chooseOne = React.useCallback(() => {
    const idx = Math.trunc(Math.random() * (topics.length - 1));
    const topic = topics[idx];
    dispatch(RoutingCreators.navigate({ route: 'ChallengeDetail', params: { topic } }));
  }, [topics, dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <SafeAreaView style={styles.self}>
        <Text
          style={[
            styles.prompt,
            {
              marginBottom: scale(8),
            }
          ]}
        >
          {t('choose your topic for today')}
        </Text>
        <Roulette
          width={rouletteWidth}
          items={topics}
          onPress={goToChallenge}
          progressPerTopic={progressPerTopic}
        />
        <View style={styles.row}>
          <Text style={styles.prompt}>{t('or')}</Text>
          <Button type="primary" style={styles.btn} onPress={chooseOne}>
            <Text style={styles.btnText}>{t('let us choose one for you')}</Text>
          </Button>
        </View>

        <Text style={styles.promptSmall}>{t('please note: you can only choose one challenge per day')}</Text>
      </SafeAreaView>
    </LinearGradient>
  );
}

const DEVICE_HEIGHT = Dimensions.get('window').height;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  prompt: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT - scale(2),
  },
  promptSmall: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT - scale(8),
    marginBottom: scale(32),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: scale(16),
  },
  btn: {
    marginLeft: scale(8),
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT - scale(8),
  },
});

const mapStateToProps = state => ({
  progressPerTopic: progressSelectors.selectProgressPerTopic(state),
  topics: topicsSelectors.selectTopics(state),
  activeChallenge: challengesSelectors.selectActiveChallenge(state),
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapStateToProps, mapDispatchToProps)(Home);
