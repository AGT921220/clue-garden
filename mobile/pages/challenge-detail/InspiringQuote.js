import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import { Colors, Dimen, Fonts } from '../../constants';
import chevronUp from '../../assets/icons/chevron-up.png';
import chevronDown from '../../assets/icons/chevron-down.png';
import science from '../../assets/science.png';

const logos = {
  science,
  spirituality: { url: 'https://via.placeholder.com/150?text=Spirituality' },
  society: { url: 'https://via.placeholder.com/150?text=Society' },
};

const InspiringQuote = ({ item, expanded, toggleFn }) => {
  return (
    <>
      <TouchableOpacity style={[styles.title, expanded ? null : styles.greenBorder]} onPress={toggleFn}>
        <Image style={styles.icon} source={logos[item.area]} resizeMode="contain" />
        <Text style={styles.titleText}>{t(item.area)}</Text>
        <Image resizeMode="contain" style={styles.chevron} source={expanded ? chevronUp : chevronDown} />
      </TouchableOpacity>
      {
        expanded ?
          <View style={[styles.content, styles.greenBorder]}>
            <Text style={styles.body}>{t(item.quote)}</Text>
            <Text style={styles.author}>- {t(item.author)}</Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: scale(16),
    flex: 1
  },
  greenBorder: {
    borderBottomWidth: scale(0.2),
    borderBottomColor: Colors.PRIMARY_TEXT,
  },
  icon: {
    height: scale(40),
    width: scale(40),
  },
  titleText: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    flex: 1,
    textAlign: 'center',
    marginRight: scale(-20)
  },
  chevron: {
    height: scale(20),
    width: scale(20),
    marginHorizontal: scale(10),
  },
  content: {
    paddingBottom: scale(20),
    paddingHorizontal: scale(24),
  },
  body: {
    color: Colors.DARKER_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: 16,
  },
  author: {
    color: Colors.DARKER_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    alignSelf: 'flex-end',
  },
});

InspiringQuote.propTypes = {
  item: PropTypes.shape({
    author: PropTypes.string.isRequired,
    area: PropTypes.string.isRequired,
    quote: PropTypes.string.isRequired,
  }).isRequired,
  expanded: PropTypes.bool.isRequired,
  toggleFn: PropTypes.func.isRequired,
};

export default InspiringQuote;
