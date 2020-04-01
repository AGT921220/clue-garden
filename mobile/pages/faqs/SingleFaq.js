import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet, Dimensions } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import { Colors, Dimen, Fonts } from '../../constants';
import chevronUp from '../../assets/icons/chevron-up.png';
import chevronDown from '../../assets/icons/chevron-down.png';
import separator from '../../assets/line-arrow.png';

const SingleFaq = ({ item, expanded, toggleFn }) => {
  return (
    <>
      <TouchableOpacity style={styles.titleContainer} onPress={toggleFn}>
        {expanded && <Image resizeMode="contain" style={styles.separator} source={separator} />}
        <View style={[styles.title, expanded ? null : styles.greenBorder]}>
          <View style={styles.circle}></View>
          <Text style={styles.titleText}>{t(item.question)}</Text>
          <Image resizeMode="contain" style={styles.chevron} source={expanded ? chevronUp : chevronDown} />
        </View>
      </TouchableOpacity>
      {
        expanded ?
          <View style={styles.content}>
            <Text style={styles.contentText}>{t(item.answer)}</Text>
          </View> :
          null
      }
    </>
  );
}
const DEVICE_WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
  titleContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  separator: {
    width: scale((DEVICE_WIDTH) - scale(40)),
    height: scale(25)
  },
  title: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(16),
    letterSpacing: '0.5',
    flex: 1,
  },
  greenBorder: {
    borderTopColor: Colors.GREEN_BORDER,
    borderTopWidth: scale(1),
  },
  titleText: {
    color: Colors.DARK_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_MEDIUM,
    paddingHorizontal: scale(10),
    textAlign: 'center',
    flex: 1,
  },
  circle: {
    height: scale(16),
    width: scale(16),
    borderColor: Colors.PRIMARY_TEXT,
    borderWidth: .5,
    borderRadius: scale(16) / 2,
    backgroundColor: 'transparent',
  },
  chevron: {
    height: scale(20),
    width: scale(20),
  },
  content: {
    paddingBottom: scale(20),
    paddingHorizontal: scale(24),
  },
  contentText: {
    color: Colors.DARKISH_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_MEDIUM,
  },
});

SingleFaq.propTypes = {
  item: PropTypes.shape({
    question: PropTypes.string.isRequired,
    answer: PropTypes.string.isRequired,
  }).isRequired,
  expanded: PropTypes.bool.isRequired,
  toggleFn: PropTypes.func.isRequired,
};

export default SingleFaq;
