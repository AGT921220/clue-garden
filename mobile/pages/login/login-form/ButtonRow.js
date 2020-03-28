import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import Button from '../../../components/Button';
import Icon from '../../../components/Icon';
import { Colors, Dimen, Fonts } from '../../../constants';
import { translate as t } from '../../../intl';

const ButtonRow = ({ onPressEmail, onPressFacebook, onPressGoogle }) => {
  return (
    <View style={styles.self}>
      <Button type="outline" onPress={onPressFacebook}>
        <Icon name="facebook-f" size={scale(28)} color={Colors.BTN_PRIMARY} />
      </Button>
      <Button type="outline" onPress={onPressGoogle}>
        <Icon name="google" size={scale(28)} color={Colors.BTN_PRIMARY} />
      </Button>
      <Button type="primary" onPress={onPressEmail}>
        <Text style={styles.loginBtn}>{t('Log in')}</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch'
  },
  loginBtn: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  }
});

ButtonRow.propTypes = {
  onPressFacebook: PropTypes.func.isRequired,
  onPressGoogle: PropTypes.func.isRequired,
  onPressEmail: PropTypes.func.isRequired,
};

export default ButtonRow;
