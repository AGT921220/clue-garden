import React from 'react';
import { ImageBackground, TextInput, StyleSheet, Dimensions } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../constants';
import textInputBackground from '../assets/text-input-bg.png';

const LongTextInput = ({ backgroundColor, value, onChangeText, inputAccessoryViewId, editable }) => {
  return (
    <ImageBackground
      style={[styles.self, backgroundColor ? { tintColor: backgroundColor } : {}]}
      source={textInputBackground}
      resizeMode="contain"
    >
      <TextInput
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
        multiline
        editable={editable}
        inputAccessoryViewID={inputAccessoryViewId}
      />
    </ImageBackground>
  );
}


const { height } = Dimensions.get('window');

const adjustment = height < 700 ? 4 : 0

const styles = StyleSheet.create({
  self: {
    marginHorizontal: scale(16),
    marginTop: scale(8 - adjustment),
    marginBottom: scale(24 - adjustment),
    paddingHorizontal: scale(16),
    paddingVertical: scale(32),
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignSelf: 'stretch',
    height: scale(180),
  },
  textInput: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    flex: 1,
  },
});

LongTextInput.propTypes = {
  backgroundColor: PropTypes.string,
  editable: PropTypes.bool,
  inputAccessoryViewId: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
};

LongTextInput.defaultProps = {
  editable: true,
};

export default LongTextInput;
