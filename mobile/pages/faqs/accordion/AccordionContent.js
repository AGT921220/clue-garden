import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../../intl';
import { Colors, Dimen, Fonts } from '../../../constants';
import chevronUp from '../../../assets/icons/chevron-up.png';
import chevronDown from '../../../assets/icons/chevron-down.png';

const AccordionContent = ({ item, expanded, onPress }) => {
  return (
    <>
      <TouchableOpacity style={[styles.title, expanded ? null : styles.greenBorder]} onPress={onPress}>
        <Text style={styles.titleText}>{t(item.title)}</Text>
        <Image resizeMode="contain" style={styles.chevron} source={expanded ? chevronUp : chevronDown} />
      </TouchableOpacity>
      {
        expanded ?
          <View style={[styles.content, styles.greenBorder]}>
            <Text style={styles.contentText}>{t(item.content)}</Text>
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
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: scale(16),
    flex: 1
  },
  greenBorder: {
    borderBottomWidth: scale(0.2),
    borderBottomColor: Colors.PRIMARY_TEXT,
  },
  titleText: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    flex: 1,
    textAlign: 'center',
    marginRight: scale(-20)
  },
  chevron: {
    height: scale(20),
    width: scale(20),
    alignSelf: 'flex-end',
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

AccordionContent.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
  }).isRequired,
  expanded: PropTypes.bool.isRequired,
  onPress: PropTypes.func,
};

AccordionContent.defaultProps = {
  onPress: () => {},
};
 
export default AccordionContent;
