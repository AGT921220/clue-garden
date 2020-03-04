import React from 'react';
import { Dimensions, Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../../constants';
import { translate as t } from '../../intl';
import Button from '../../components/Button';
import Icon from '../../components/Icon';

const ChallengeDetailHeader = ({ style, goBack, topic, done, total, hideBack }) => {
  return (
    <View style={style}>
      <View style={styles.self}>
        <Button type="flat" onPress={goBack}>
          {!hideBack && <Icon color={Colors.PRIMARY_TEXT} name="chevron-left" size={scale(28)} />}
        </Button>

        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.title}>{t('challenge')}</Text>
            <Text style={styles.topic}>{t(topic)}</Text>
          </View>
        </View>

        <Text style={styles.fraction}>{done}/{total}</Text>
      </View>
      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.LIGHT,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
  },
  topic: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: scale(28),
    textAlign: 'center',
  },
  fraction: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  separator: {
    marginVertical: scale(16),
    height: .5,
    width: Dimensions.get('window').width - scale(64),
    backgroundColor: Colors.LIGHT_GREEN_TEXT,
  },
});

ChallengeDetailHeader.propTypes = {
  style: PropTypes.oneOf([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
  goBack: PropTypes.func.isRequired,
  topic: PropTypes.string.isRequired,
  done: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  hideBack: PropTypes.bool,
};

ChallengeDetailHeader.defaultProps = {
  style: {},
};

export default ChallengeDetailHeader;
