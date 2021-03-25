import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors } from '../constants';

const Button = ({ children, type, onPress, style, ...props }) => {
  return (
    <TouchableOpacity
      style={[styles.self, styles[type], style]}
      onPress={onPress}
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  self: {
    borderRadius: 32,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(8),
    paddingVertical: scale(8),
  },
  primary: {
    backgroundColor: Colors.BTN_PRIMARY,
    minWidth: '50%',
    paddingHorizontal: scale(16),
  },
  secondary: {
    backgroundColor: Colors.WHITE,
    minWidth: '50%',
    paddingHorizontal: scale(16)
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: Colors.BTN_PRIMARY,
    borderWidth: 1,
  },
  flat: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  }
});

Button.defaultProps = {
  style: {},
};

Button.propTypes = {
  style: PropTypes.object,
  type: PropTypes.oneOf(['primary', 'secondary', 'outline', 'flat']),
  onPress: PropTypes.func.isRequired
};

export default Button;
