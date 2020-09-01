import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, TouchableOpacity, Text } from "react-native";
import { scale } from 'react-native-size-matters';
import { FontAwesome } from '@expo/vector-icons';

import { Colors, Dimen, Fonts } from '../constants';
import DropdownModal from './DropdownModal';

const DropdownInput = ({ style, placeholder, value, options, onChangeValue, onBlur }) => {
  const [visible, setVisible] = React.useState(false);

  const show = React.useCallback(() => {
    setVisible(true);
  }, [setVisible]);

  const hide = React.useCallback(() => {
    setVisible(false);
    if (onBlur) { onBlur(); }
  }, [setVisible]);

  return (
    <>
      <TouchableOpacity style={[styles.self, style]} onPress={show}>
        <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
          {value || placeholder}
        </Text>
        <FontAwesome
          name="chevron-down"
          size={16}
          color="#FFFFFF"
        />
      </TouchableOpacity>
      <DropdownModal
        visible={visible}
        hide={hide}
        value={value}
        options={options}
        onChangeValue={onChangeValue}
        iconName="question"
        labelFormatter={(v) => v ? v : placeholder}
      />
    </>
  );
}

const styles = StyleSheet.create({
  self: {
    backgroundColor: Colors.TEXT_INPUT_BG,
    borderRadius: scale(32),
    paddingHorizontal: scale(16),
    paddingVertical: scale(8),
    marginBottom: scale(8),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    color: Colors.TEXT_INPUT_COLOR,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
  },
});

DropdownInput.propTypes = {
  style: PropTypes.object,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  onChangeValue: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
};

export default DropdownInput;
