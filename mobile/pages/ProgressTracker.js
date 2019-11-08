import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import { Colors } from '../constants';
import { translate as t } from '../intl';
import ProgressTrackerHeader from './progress-tracker/ProgressTrackerHeader';
import ProgressBar from './progress-tracker/ProgressBar';

const ProgressTracker = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <FlatList
        contentContainerStyle={styles.self}
        data={[
          { done: 5, total: 7, title: t('wisdom'), color: ['#00414D', '#00888B'] },
          { done: 2, total: 7, title: t('focus'), color: ['#048D70', '#44B56A'] },
          { done: 3, total: 7, title: t('nature'), color: ['#08863A', '#9DCC45'] },
          { done: 3, total: 7, title: t('love'), color: ['#9D2B75', '#EB516B'] },
          { done: 3, total: 7, title: t('wonder'), color: ['#FF7900', '#FFD51F'] },
          { done: 3, total: 7, title: t('hope'), color: ['#057DC2', '#51C4EA'] },
          { done: 3, total: 7, title: t('purity'), color: ['#692F83', '#824E98'] },
        ]}
        renderItem={({ item, index }) =>
          <ProgressBar
            style={{
              marginVertical: scale(8),
              marginTop: index === 0 ? scale(16) : 0,
            }}
            {...item}
          />
        }
        keyExtractor={item => item.title}
        ListHeaderComponent={<ProgressTrackerHeader level={1} done={16} total={20} />}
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
 
export default ProgressTracker;
