import React from 'react';
import { Dimensions, Text, View, StyleSheet, Image } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import capitalize from 'lodash/capitalize';

import { Colors, Dimen, Fonts } from '../../constants';
import { translate as t } from '../../intl';
import Button from '../../components/Button';
import Icon from '../../components/Icon';
import wisdom from '../../assets/icons/progress/wisdom.png';
import focus from '../../assets/icons/progress/focus.png';
import nature from '../../assets/icons/progress/nature.png';
import love from '../../assets/icons/progress/love.png';
import wonder from '../../assets/icons/progress/wonder.png';
import hope from '../../assets/icons/progress/hope.png';
import purity from '../../assets/icons/progress/purity.png';

const iconsMap = {
  wisdom,
  focus,
  nature,
  love,
  wonder,
  hope,
  purity,
}

const ChallengeDetailHeader = ({ style, goBack, topic, hideBack }) => {
  return (
    <View style={style}>
      <View style={styles.self}>
        <Button style={styles.back} type="flat" onPress={goBack}>
          {!hideBack && <Icon color={Colors.PRIMARY_TEXT} name="chevron-left" size={scale(20)} />}
        </Button>

        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <Image style={styles.icon} source={iconsMap[topic]} resizeMode="contain" />
          </View>
          <Text style={styles.topic}>{capitalize(t(topic))}</Text>
        </View>
      </View>
      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  back: {
    position: 'absolute',
    left: 0
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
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
    fontSize: scale(24),
    textAlign: 'center',
  },
  iconContainer: {
    height: scale(28),
    width: scale(28),
    marginRight: scale(4),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: {
    width: '100%',
    flex: 1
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
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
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
