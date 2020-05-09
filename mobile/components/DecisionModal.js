import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { FancyAlert } from 'react-native-expo-fancy-alerts';
import { FontAwesome } from '@expo/vector-icons';

import Button from './Button';
import { Colors, Dimen, Fonts } from '../constants';

const DecisionModal = ({ open, title, subtitle, okLabel, cancelLabel, onAccept, onCancel, buttonsArray }) => {
  return <FancyAlert
    style={styles.alert}
    icon={
      <View style={[ styles.icon, { borderRadius: 32 } ]}>
        <FontAwesome
          name="exclamation"
          size={36}
          color="#FFFFFF"
        />
      </View>
    }
    onRequestClose={onCancel}
    visible={open}
  >
    <View style={styles.content}>
      <Text style={styles.titleText}>{title}</Text>
      <Text style={styles.subtitleText}>{subtitle}</Text>

      {
        buttonsArray
        ? buttonsArray.map(button => (
          <Button key={`button-${button.label}`} type={button.type} style={styles.btn} onPress={button.onPress}>
            <Text style={styles.btnText}>{button.label}</Text>
          </Button>
        ))
        : (
          <Button type="primary" style={styles.btn} onPress={onAccept}>
            <Text style={styles.btnText}>{okLabel}</Text>
          </Button>
        )
      }

      <Button type="primary" style={styles.cancelBtn} onPress={onCancel}>
        <Text style={styles.btnCancelText}>{cancelLabel}</Text>
      </Button>
    </View>
  </FancyAlert>;
}

const styles = StyleSheet.create({
  alert: {
    backgroundColor: '#EEEEEE',
  },
  icon: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.DARK_GREEN_TEXT,
    width: '100%',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -16,
    marginBottom: 16,
  },
  titleText: {
    fontFamily: Fonts.EXTRA_BOLD,
    color: Colors.DARK_GREEN_TEXT,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
  },
  subtitleText: {
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_MEDIUM,
    textAlign: 'center',
  },
  btn: {
    alignSelf: 'stretch',
    backgroundColor: Colors.DARK_GREEN_TEXT,
    marginTop: 16,
  },
  cancelBtn: {
    alignSelf: 'stretch',
    borderWidth: 1,
    borderColor: Colors.DARK_GREEN_TEXT,
    backgroundColor: 'transparent',
    marginTop: 16,
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_MEDIUM,
  },
  btnCancelText: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_MEDIUM,
  },
});

export default DecisionModal;
