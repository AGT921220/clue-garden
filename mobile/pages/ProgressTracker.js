import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { authSelectors, challengesSelectors } from '@clue-garden/core';

import TopBar from '../components/TopBar';
import { Colors } from '../constants';
import ProgressTrackerHeader from './progress-tracker/ProgressTrackerHeader';
import ProgressBar from './progress-tracker/ProgressBar';

const ProgressTracker = ({ navigation, level, progress: { done, total }, progressPerTopic = [] }) => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar navigation={navigation} />
      <FlatList
        contentContainerStyle={styles.self}
        data={progressPerTopic}
        renderItem={({ item, index }) =>
          <ProgressBar
            style={{
              marginVertical: scale(8),
              marginTop: index === 0 ? scale(16) : 0,
            }}
            {...item}
          />
        }
        keyExtractor={item => item.name}
        ListHeaderComponent={<ProgressTrackerHeader level={level} done={done} total={total} />}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    paddingHorizontal: scale(32),
    paddingBottom: scale(32)
  },
});

const mapStateToProps = state => ({
  level: authSelectors.selectActiveUserLevel(state),
  progress: challengesSelectors.selectProgress(state),
  progressPerTopic: challengesSelectors.selectProgressPerTopic(state),
})

export default connect(mapStateToProps)(ProgressTracker);
