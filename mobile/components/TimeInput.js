import React from 'react';
import { Dimensions, Picker, StyleSheet, TouchableOpacity, Text, Modal, View } from "react-native";
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import { FontAwesome } from '@expo/vector-icons';
import moment from 'moment';

import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import Button from './Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ALERT_WIDTH = SCREEN_WIDTH - (SCREEN_WIDTH / 4);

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
      <Modal
        visible={visible}
        animationType="fade"
        transparent
        onRequestClose={hide}
      >
        <View style={styles.container}>
          <View style={[styles.iconCircle, { top: 32 }]}>
            <FontAwesome name="clock-o" size={30} color={Colors.WHITE} />
          </View>

          <View style={styles.content}>
            <View style={[styles.iconCircle, { top: -32 }]}>
              <FontAwesome name="clock-o" size={30} color={Colors.WHITE} />
            </View>

            <Picker
              selectedValue={value}
              onValueChange={onChangeValue}
              style={{ width: '100%', top: -16 }}
            >
              {
                options.map(op =>
                  <Picker.Item
                    label={moment(`${op}`, 'h').format('ha').toUpperCase()}
                    value={op}
                  />)
              }
            </Picker>

            <Button type="primary" style={styles.btn} onPress={hide}>
              <Text style={styles.btnText}>{t('done')}</Text>
            </Button>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  self: {
    paddingHorizontal: scale(8),
    paddingVertical: scale(8),
  },
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'column',
    alignItems: 'center',
    width: ALERT_WIDTH,
    paddingHorizontal: scale(8),
    borderRadius: scale(16),
    backgroundColor: '#EEEEEE',
  },
  iconCircle: {
    height: 64,
    width: 64,
    borderRadius: 32,
    borderWidth: 4,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.BTN_PRIMARY,
    borderColor: '#EEEEEE'
  },
  text: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  btn: {
    alignSelf: 'stretch',
    marginBottom: 8,
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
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
