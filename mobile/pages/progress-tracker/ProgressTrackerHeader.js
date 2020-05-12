import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Fonts } from '../../constants';
import { translate as t } from '../../intl';

const ProgressTrackerHeader = ({ level, done, total }) => {
  return (
    <View style={styles.self}>
      <Text style={styles.title}>{t('Progress')}</Text>
      <Text style={styles.progress}>{t('Level')} {level}</Text>

      <View style={styles.row}>
        <Text style={styles.challenges}>{t('Challenges completed:')}</Text>
        <Text style={styles.fraction}>{done}/{total}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    marginTop: scale(8),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scale(24),
    paddingHorizontal: scale(8),
    paddingBottom: scale(4),
    borderBottomColor: Colors.SEPARATOR,
    borderBottomWidth: 1,
  },
  title: {
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
    textAlign: 'center',
    color: Colors.TITLES,
  },
  progress: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
    textAlign: 'center',
  },
  challenges: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(16),
  },
  fraction: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(16),
  },
});

ProgressTrackerHeader.propTypes = {
  level: PropTypes.number.isRequired,
  done: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};

export default ProgressTrackerHeader;
