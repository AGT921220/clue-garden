import React from 'react';
import { Image, TouchableWithoutFeedback, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { tappedRegion } from './vectors';
import roulette from '../../assets/roulette.png';

const Roulette = ({ width, items, onPress, style }) => {
  const [params, setParams] = React.useState();
  const [scaleAnim] = React.useState(new Animated.Value(0));
  const [rotateAnim] = React.useState(new Animated.Value(0));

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

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(
        rotateAnim,
        {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }
      ),
      Animated.sequence([
        Animated.timing(
          scaleAnim,
          {
            toValue: 1.1,
            duration: 500,
            useNativeDriver: true,
          }
        ),
        Animated.timing(
          scaleAnim,
          {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }
        )
      ],)
    ]).start();
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  return (
    <TouchableWithoutFeedback style={style} onPress={_onPress}>
      <Animated.Image
        style={{ height: width, width, transform: [{ scale: scaleAnim }, { rotate: spin }] }}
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
