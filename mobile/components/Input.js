import React from 'react';
import { TextInput, StyleSheet, Platform } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../constants';

const Input = ({ style, secure, value, onChangeText, onBlur, placeholder, keyboardType, autoCapitalize, autoCorrect }) => {
  return (
    <TextInput
      secureTextEntry={secure}
      style={[styles.self, style]}
      placeholder={placeholder}
      placeholderTextColor={Colors.TEXT_INPUT_PLACEHOLDER_COLOR}
      value={value}
      onChangeText={onChangeText}
      onBlur={onBlur}
      keyboardType={keyboardType}
      autoCapitalize={autoCapitalize ? 'sentences' : 'none'}
      autoCorrect={autoCorrect}
    />
  );
}

const styles = StyleSheet.create({
  self: {
    backgroundColor: Colors.TEXT_INPUT_BG,
    borderRadius: scale(32),
    color: Colors.TEXT_INPUT_COLOR,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
    paddingHorizontal: scale(16),
    paddingVertical: scale(Platform.select({ ios: 8, android: 4 })),
    marginBottom: scale(8),
  }
});

Input.propTypes = {
  secure: PropTypes.bool,
  onChangeText: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  onBlur: PropTypes.func,
  placeholder: PropTypes.string,
  style: PropTypes.object,
  keyboardType: PropTypes.string,
  autoCapitalize: PropTypes.bool,
  autoCorrect: PropTypes.bool,
};

Input.defaultProps = {
  secure: false,
  keyboardType: 'default',
  autoCapitalize: false,
  autoCorrect: false,
};

export default Input;
