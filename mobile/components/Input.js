import React from 'react';
import { TextInput, StyleSheet, Platform, View } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../constants';

const Input = ({ style, secure, value, onChangeText, onBlur, placeholder, keyboardType, autoCapitalize, autoCorrect }) => {
  return (
      <View style={[styles.inputContainer, style]}>
          <TextInput
              secureTextEntry={secure}
              style={[styles.self]}
              placeholder={placeholder}
              placeholderTextColor={Colors.WHITE}
              value={value}
              onChangeText={onChangeText}
              onBlur={onBlur}
              keyboardType={keyboardType}
              autoCapitalize={autoCapitalize ? 'sentences' : 'none'}
              autoCorrect={autoCorrect}
          />
      </View>
  );
}

const styles = StyleSheet.create({
    self: {
        color: Colors.TEXT_INPUT_COLOR,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(14)
    },
    inputContainer: {
        borderRadius: scale(32),
        backgroundColor: Colors.TEXT_INPUT_BG,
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
