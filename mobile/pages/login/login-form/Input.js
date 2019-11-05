import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../../../constants';

const Input = ({ style, secure, value, onChangeText, placeholder, keyboardType, autoCapitalize, autoCorrect }) => {
  return (
    <TextInput
      secureTextEntry={secure}
      style={[styles.self, style]}
      placeholder={placeholder}
      placeholderTextColor={Colors.TEXT_INPUT_PLACEHOLDER_COLOR}
      value={value}
      onChangeText={onChangeText}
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
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    paddingHorizontal: scale(16),
    paddingVertical: scale(8),
    marginBottom: scale(8)
  }
});

Input.propTypes = {
  secure: PropTypes.bool,
  onChangeText: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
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
