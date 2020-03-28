import React from 'react';
import { StyleSheet, TouchableOpacity, Text } from "react-native";
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import moment from 'moment';

import { Colors, Dimen, Fonts } from '../constants';
import DropdownModal from './DropdownModal';

const TimeInput = ({ style, value, onChangeValue }) => {
  const [visible, setVisible] = React.useState(false);
  const [options] = React.useState(new Array(24).fill(null).map((_, idx) => idx));

  const show = React.useCallback(() => {
    setVisible(true);
  }, [setVisible]);

  const hide = React.useCallback(() => {
    setVisible(false);
  }, [setVisible]);

  return (
    <>
      <TouchableOpacity style={[styles.self, style]} onPress={show}>
        <Text style={styles.text}>
          {moment(`${value}`, 'h').format('ha').toUpperCase()}
        </Text>
      </TouchableOpacity>
      <DropdownModal
        visible={visible}
        hide={hide}
        value={value}
        options={options}
        onChangeValue={onChangeValue}
        iconName="clock-o"
        labelFormatter={(op) => moment(`${op}`, 'h').format('ha').toUpperCase()}
      />
    </>
  );
}

const styles = StyleSheet.create({
  self: {
    paddingHorizontal: scale(8),
    paddingVertical: scale(8),
  },
  text: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

TimeInput.propTypes = {
  style: PropTypes.object,
  value: PropTypes.number.isRequired,
  onChangeValue: PropTypes.func.isRequired,
};

export default TimeInput;
