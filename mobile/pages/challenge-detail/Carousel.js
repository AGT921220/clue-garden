import React from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';

import Indicator from './carousel/Indicator';
import InspiringQuote from './carousel/InspiringQuote';

const Carousel = ({ data }) => {
  const [selected, setSelected] = React.useState(0);

  const updateCurrentIdx = React.useCallback(({ viewableItems }) => {
    if (viewableItems.length) {
      setSelected(viewableItems[0].index);
    }
  }, [setSelected])

  return (
    <View>
      <FlatList
        horizontal
        pagingEnabled
        data={data}
        renderItem={({ item }) => <InspiringQuote {...item} />}
        keyExtractor={item => item.area}
        scrollEventThrottle={10}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={updateCurrentIdx}
        viewabilityConfig={{ itemVisiblePercentThreshold: 100 }}
      />
      <Indicator currentSlide={selected} totalSlides={data.length} />
    </View>
  );
}

Carousel.propTypes = {
  data: PropTypes.array.isRequired,
};
 
export default Carousel;
