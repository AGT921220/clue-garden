import React from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, Text, FlatList, StyleSheet, Image } from 'react-native';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../intl';
import { Colors, Dimen, Fonts } from '../constants';
import chevronUp from '../assets/icons/chevron-up.png';
import chevronDown from '../assets/icons/chevron-down.png';

const Accordion = ({ data }) => {
  const [selected, setSelected] = React.useState(null);
  const toggleExpand = React.useCallback(index => () => {
    if (selected === index) {
      setSelected(null);
    } else {
      setSelected(index);
    }
  }, [setSelected, selected]);

  return (
    <FlatList
      keyExtractor={(item, index) => `${item.title}-${index}`}
      style={styles.self}
      data={data}
      extraData={selected}
      renderItem={({ item, index }) => {
        const expanded = selected === index;
        return (
          <>
            <TouchableOpacity style={[styles.title, expanded ? null : styles.greenBorder]} onPress={toggleExpand(index)}>
              <Text style={styles.titleText}>{t(item.title)}</Text>
              <Image resizeMode="contain" style={styles.chevron} source={expanded ? chevronUp : chevronDown} />
            </TouchableOpacity>
            {
              expanded &&
                <View style={[styles.content, styles.greenBorder]}>
                  <Text style={styles.contentText}>{t(item.content)}</Text>
                </View>
            }
          </>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  self: {
    width: '90%'
  },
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
  }
});

Accordion.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      content: PropTypes.string,
    })
  ),
}

export default Accordion;
