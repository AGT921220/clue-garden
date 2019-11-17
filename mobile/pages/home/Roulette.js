import React from 'react';
import { Image, TouchableWithoutFeedback } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { tappedRegion } from './vectors';
import roulette from '../../assets/roulette.png';

const Roulette = ({ width, items, onPress, style }) => {
  const [params, setParams] = React.useState();

  const onLayout = React.useCallback(e => {
    if (params) {
      return;
    }

    const { width } = e.nativeEvent.layout;
    const radius = width / 2;
    const sectionWidth = 360 / items.length;
    const rotationOffset = 0;
    const centralOffset = 50;

    setParams({ radius, sectionWidth, rotationOffset, centralOffset });
  }, [params, setParams]);

  const _onPress = React.useCallback(e => {
    e.stopPropagation();
    const tapLocation = { x: e.nativeEvent.locationX - params.radius, y: params.radius - e.nativeEvent.locationY };
    const idx = tappedRegion(params, tapLocation);

    if (idx === -1) {
      return;
    }

    const tapped = items[idx];
    onPress(tapped);
  }, [params, onPress]);

  return (
    <TouchableWithoutFeedback style={style} onPress={_onPress}>
      <Image
        style={{ height: width, width }}
        onLayout={onLayout}
        source={roulette}
        resizeMode="contain"
      />
    </TouchableWithoutFeedback>
  );
}

Roulette.propTypes = {
  width: PropTypes.number,
  items: PropTypes.array.isRequired,
  onPress: PropTypes.func,
  style: PropTypes.object,
};

Roulette.defaultProps = {
  width: scale(300),
  onPress: () => {},
  style: {},
};
 
export default Roulette;
