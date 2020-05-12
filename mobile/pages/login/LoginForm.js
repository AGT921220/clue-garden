import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import FieldWrapper from '../../components/FieldWrapper';
import Button from '../../components/Button';
import ButtonRow from './login-form/ButtonRow';
import Input from '../../components/Input';
import { Colors, Fonts } from '../../constants';
import formDefinition from './formDefinition';

const LoginForm = ({
  values,
  errors,
  touched,
  setFieldValue,
  setFieldTouched,
  handleSubmit,
  onPressFacebook,
  onPressForgotPassword,
  onPressGoogle
}) => {

  const onChange = React.useCallback(key => value => {
    setFieldValue(key, value);
  }, [setFieldValue]);

  const onBlur = React.useCallback(key => () => {
    setFieldTouched(key, true);
  }, [setFieldTouched]);

  return (
    <View style={styles.self}>
      <FieldWrapper error={errors.email} touched={touched.email} required>
        <Input
          value={values.email}
          style={{ marginBottom: scale(20) }}
          onChangeText={onChange('email')}
          onBlurText={onBlur('email')}
          placeholder={t('Email')}
          keyboardType="email-address"
        />
      </FieldWrapper>

      <FieldWrapper error={errors.password} touched={touched.password} required>
        <Input
          style={{ marginBottom: 0 }}
          secure
          value={values.password}
          onChangeText={onChange('password')}
          onBlurText={onBlur('password')}
          placeholder={t('Password')}
        />
      </FieldWrapper>

      <View style={styles.row}>
        <Button type="flat" onPress={onPressForgotPassword}>
          <Text style={styles.forgotPwd}>{t('Forgot?')}</Text>
        </Button>
      </View>

      <ButtonRow
        onPressEmail={handleSubmit}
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
    marginHorizontal: scale(58)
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
    fontSize: scale(14),
    marginBottom: scale(24)
  }
});

LoginForm.propTypes = {
  onPressEmail: PropTypes.func.isRequired,
  onPressFacebook: PropTypes.func.isRequired,
  onPressForgotPassword: PropTypes.func.isRequired,
  onPressGoogle: PropTypes.func.isRequired,
};

export default formDefinition(LoginForm);
