import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { RoutingCreators, topicsSelectors, challengesSelectors } from '@clue-garden/core';

import Roulette from './home/Roulette';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const Home = ({ dispatch, topics, activeChallenge }) => {
  const { height, width } = Dimensions.get('window');
  const rouletteWidth = height < 600 ? height / 2 - scale(30) : width - scale(30);

  React.useEffect(() => {
    if (activeChallenge) {
      dispatch(RoutingCreators.resetStack({ route: 'Challenge' }));
    }
  }, [])

  const goToChallenge = React.useCallback(topic => {
    dispatch(RoutingCreators.navigate({ route: 'ChallengeDetail', params: { topic } }));
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <SafeAreaView style={styles.self}>
        <Text
          style={[
            styles.welcome,
            {
              marginBottom: height < 600 ?
                scale(8) :
                scale(32),
            }
          ]}
        >
          {t('choose a challenge')}
        </Text>
        <Roulette
          width={rouletteWidth}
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
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

const mapStateToProps = state => ({
  topics: topicsSelectors.selectTopics(state),
  activeChallenge: challengesSelectors.selectActiveChallenge(state),
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapStateToProps, mapDispatchToProps)(Home);
