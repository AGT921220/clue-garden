import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import Button from '../../components/Button';
import ButtonRow from './login-form/ButtonRow';
import Input from '../../components/Input';
import { Colors, Fonts } from '../../constants';

const LoginForm = ({ onPressEmail, onPressFacebook, onPressForgotPassword, onPressGoogle }) => {
  const [formValue, setFormValue] = React.useState({ email: '', password: '' });

  const onChange = React.useCallback(key => text => {
    setFormValue({ ...formValue, [key]: text });
  }, [formValue, setFormValue]);

  return (
    <View style={styles.self}>
      <Input
        style={{ marginBottom: scale(24) }}
        value={formValue.email}
        onChangeText={onChange('email')}
        placeholder={t('email')}
        keyboardType="email-address"
      />

      <Input
        style={{ marginBottom: 0 }}
        secure
        value={formValue.password}
        onChangeText={onChange('password')}
        placeholder={t('password')}
      />

      <View style={styles.row}>
        <Button type="flat" onPress={onPressForgotPassword}>
          <Text style={styles.forgotPwd}>{t('forgot password?')}</Text>
        </Button>
      </View>

      <ButtonRow
        onPressEmail={() => onPressEmail(formValue)}
        onPressFacebook={onPressFacebook}
        onPressGoogle={onPressGoogle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    backgroundColor: 'transparent',
    marginHorizontal: scale(64)
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  forgotPwd: {
    color: Colors.DARKER_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
    marginBottom: scale(24)
  }
});

LoginForm.propTypes = {
  onPressEmail: PropTypes.func.isRequired,
  onPressFacebook: PropTypes.func.isRequired,
  onPressForgotPassword: PropTypes.func.isRequired,
  onPressGoogle: PropTypes.func.isRequired,
};
 
export default LoginForm;
