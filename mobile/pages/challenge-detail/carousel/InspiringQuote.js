import React from 'react';
import { Dimensions, Image, Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../../../constants';
import { translate as t } from '../../../intl';
import science from '../../../assets/science.png';

const logos = {
  science,
  spirituality: { url: 'https://via.placeholder.com/150?text=Spirituality' },
  society: { url: 'https://via.placeholder.com/150?text=Society' },
};

const InspiringQuote = ({ area, quote, author }) => {
  return (
    <View style={styles.self}>
      <Image style={styles.logo} source={logos[area]} resizeMode="contain" />
      <Text style={styles.title}>{t(area)}</Text>

      <Text style={styles.body}>{t(quote)}</Text>
      <Text style={styles.body}>- {t(author)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: Dimensions.get('window').width,
  },
  logo: {
    height: scale(100),
    width: scale(100),
    marginBottom: scale(16),
  },
  title: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: scale(16),
    textAlign: 'center',
  },
  body: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginHorizontal: scale(16),
    marginBottom: scale(8),
    textAlign: 'center',
  },
});

InspiringQuote.propTypes = {
  area: PropTypes.oneOf(['science', 'spirituality', 'society']).isRequired,
  quote: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
};

export default InspiringQuote;
