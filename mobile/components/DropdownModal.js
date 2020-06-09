import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, Dimensions, Modal, View, Picker } from "react-native";
import { FontAwesome } from '@expo/vector-icons';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../constants';
import Button from './Button';
import { translate as t } from '../intl';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ALERT_WIDTH = SCREEN_WIDTH - (SCREEN_WIDTH / 4);

const DropdownModal = ({ visible, hide, value, options, onChangeValue, iconName, labelFormatter }) => {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={hide}
    >
      <View style={styles.container}>
        <View style={[styles.iconCircle, { top: 32 }]}>
          <FontAwesome name={iconName} size={30} color={Colors.WHITE} />
        </View>

        <View style={styles.content}>
          <View style={[styles.iconCircle, { top: -32 }]}>
            <FontAwesome name={iconName} size={30} color={Colors.WHITE} />
          </View>

          <Picker
            selectedValue={value}
            onValueChange={onChangeValue}
            style={{ width: '100%', top: -16 }}
          >
            {
              options.map(op =>
                <Picker.Item
                  key={`drop-${labelFormatter}`}
                  label={labelFormatter ? labelFormatter(op) : op}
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
  );
}

const styles = StyleSheet.create({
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

DropdownModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  hide: PropTypes.func.isRequired,
  value: PropTypes.string,
  options: PropTypes.array.isRequired,
  onChangeValue: PropTypes.func.isRequired,
  iconName: PropTypes.string.isRequired,
  labelFormatter: PropTypes.func,
};

export default DropdownModal;
