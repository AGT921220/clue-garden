import React from 'react';
import { Text, View, StyleSheet, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../../constants';
import { translate as t } from '../../intl';

const ProgressBar = ({ style, done, total, name, color }) => {
  const progress = total > 0 ? done / total : 0;
  const [scaleAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(
      scaleAnim,
      {
        toValue: progress,
        duration: 1000,
      }
    ).start();
  }, [progress]);

  return (
    <View style={[styles.self, style]}>
      <Animated.View
        style={[{
          flex: scaleAnim,
        }, styles.progressIndicator]}
      >
        <LinearGradient
          style={[{
            width: '100%',
            height: '100%',
            borderRadius: scale(21),
          }]}
          colors={color}
          start={[0, 1]}
          end={[1, 0]}
        ></LinearGradient>
      </Animated.View>
      <View style={{
        flex: 1 - progress
      }}></View>
      <View style={styles.overlay}>
        <Text style={styles.text}>{t(name)}</Text>
        <Text style={styles.text}>{done}/{total}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: Colors.TEXT_INPUT_BG,
    borderRadius: scale(32),
    height: scale(58),
    padding: scale(8),
  },
  progressIndicator: {
    height: '100%',
    borderRadius: scale(21),
  },
  overlay: {
    position: 'absolute',
    top: scale(8),
    left: scale(8),
    bottom: scale(8),
    right: scale(8),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: scale(8),
  },
  text: {
    color: Colors.TEXT_LIGHT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

ProgressBar.propTypes = {
  style: PropTypes.object,
  done: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  color: PropTypes.arrayOf(PropTypes.string).isRequired,
};

ProgressBar.defaultProps = {
  style: {},
};

export default ProgressBar;
