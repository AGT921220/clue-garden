import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, TouchableOpacity, Text } from "react-native";
import DateTimePicker from 'react-native-modal-datetime-picker';
import moment from 'moment';
import { scale } from 'react-native-size-matters';
import { Appearance } from 'react-native-appearance';
import { FontAwesome } from '@expo/vector-icons';

import { Colors, Dimen, Fonts } from '../constants';

const DateTimeInput = ({ style, placeholder, value, onChangeDate, maximumDate, onBlur }) => {
  const [isDateTimePickerVisible, setIsDateTimePickerVisible ] = React.useState()

  const showDateTimePicker = React.useCallback(() => {
    setIsDateTimePickerVisible(true);
  }, [setIsDateTimePickerVisible]);

  const hideDateTimePicker = React.useCallback(() => {
    setIsDateTimePickerVisible(false);
    if (onBlur) { onBlur(); }
  }, [setIsDateTimePickerVisible, onBlur]);

  const handleDatePicked = React.useCallback((date) => {
    onChangeDate(date);
    hideDateTimePicker();
  }, [onChangeDate, hideDateTimePicker]);

  return (
    <>
      <TouchableOpacity style={[styles.self, style]} onPress={showDateTimePicker}>
        <Text style={styles.text}>
          {value ? moment(value).format('YYYY/MM/DD') : placeholder}
        </Text>
        <FontAwesome
          name="calendar"
          size={16}
          color="#FFFFFF"
        />
      </TouchableOpacity>
      <DateTimePicker
        date={value}
        isVisible={isDateTimePickerVisible}
        onConfirm={handleDatePicked}
        onCancel={hideDateTimePicker}
        isDarkModeEnabled={Appearance.getColorScheme() === 'dark'}
        maximumDate={maximumDate}
        datePickerModeAndroid="spinner"
      />
    </>
  );
}

const styles = StyleSheet.create({
  self: {
    backgroundColor: Colors.TEXT_INPUT_BG,
    borderRadius: scale(32),
    paddingHorizontal: scale(16),
    paddingVertical: scale(10),
    marginBottom: scale(8),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    color: Colors.TEXT_INPUT_COLOR,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

DateTimeInput.propTypes = {
  style: PropTypes.object,
  placeholder: PropTypes.string,
  maximumDate: PropTypes.instanceOf(Date),
  value: PropTypes.instanceOf(Date),
  onChangeDate: PropTypes.func.isRequired,
  onChangeDate: PropTypes.func,
};

export default DateTimeInput;
