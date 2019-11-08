import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../../constants';
import { translate as t } from '../../intl';

const ProgressTrackerHeader = ({ level, done, total }) => {
  return (
    <View style={styles.self}>
      <Text style={styles.title}>{t('progress')}</Text>
      <Text style={styles.progress}>{t('level')} {level}</Text>

      <View style={styles.row}>
        <Text style={styles.challenges}>{t('challenges')}</Text>
        <Text style={styles.fraction}>{done}/{total} {t('completed')}</Text>
      </View>

      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    marginTop: scale(16),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scale(32),
  },
  title: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.LIGHT,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
  },
  progress: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: scale(36),
    textAlign: 'center',
  },
  challenges: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.LIGHT,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  fraction: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  separator: {
    marginTop: scale(16),
    height: .5,
    width: '100%',
    backgroundColor: Colors.LIGHT_GREEN_TEXT,
  },
});

ProgressTrackerHeader.propTypes = {
  level: PropTypes.number.isRequired,
  done: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};
 
export default ProgressTrackerHeader;
