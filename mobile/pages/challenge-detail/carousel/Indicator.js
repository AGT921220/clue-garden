import React from 'react';
import { Dimensions, FlatList, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors } from '../../../constants';

const Indicator = ({ currentSlide, totalSlides }) => {
  return (
    <FlatList
      scrollEnabled={false}
      horizontal
      contentContainerStyle={styles.self}
      data={new Array(totalSlides)}
      renderItem={({ index }) =>
        <View style={[styles.node, index === currentSlide ? styles.selected : {}]} />}
      keyExtractor={(_, idx) => `${idx}`}
    />
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scale(16),
    width: Dimensions.get('window').width,
  },
  node: {
    height: scale(8),
    width: scale(8),
    borderColor: Colors.BTN_PRIMARY,
    borderRadius: scale(4),
    borderWidth: scale(.5),
    marginHorizontal: scale(4),
  },
  selected: {
    backgroundColor: Colors.BTN_PRIMARY,
  },
});

Indicator.propTypes = {
  currentSlide: PropTypes.number.isRequired,
  totalSlides: PropTypes.number.isRequired,
};

export default Indicator;
