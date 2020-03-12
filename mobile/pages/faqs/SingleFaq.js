import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import { Colors, Dimen, Fonts } from '../../constants';
import chevronUp from '../../assets/icons/chevron-up.png';
import chevronDown from '../../assets/icons/chevron-down.png';

const SingleFaq = ({ item, expanded, toggleFn }) => {
  return (
    <>
      <TouchableOpacity style={[styles.title, expanded ? null : styles.greenBorder]} onPress={toggleFn}>
        <View style={styles.circle}></View>
        <Text style={styles.titleText}>{t(item.question)}</Text>
        <Image resizeMode="contain" style={styles.chevron} source={expanded ? chevronUp : chevronDown} />
      </TouchableOpacity>
      {
        expanded ?
          <View style={[styles.content, styles.greenBorder]}>
            <Text style={styles.contentText}>{t(item.answer)}</Text>
          </View> :
          null
      }
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(16),
    flex: 1,
  },
  greenBorder: {
    borderBottomWidth: scale(0.2),
    borderBottomColor: Colors.PRIMARY_TEXT,
  },
  titleText: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
    flex: 1,
  },
  circle: {
    height: scale(18),
    width: scale(18),
    borderColor: Colors.PRIMARY_TEXT,
    borderWidth: .5,
    borderRadius: scale(18) / 2,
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
    color: Colors.DARKER_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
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
