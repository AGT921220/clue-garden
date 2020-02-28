import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Text, View, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import Button from '../../components/Button';
import Input from '../../components/Input';
import FieldWrapper from '../../components/FieldWrapper';
import { Colors, Dimen, Fonts } from '../../constants';
import DateTimeInput from '../../components/DateTimeInput';
import formDefinition from './formDefinition';

const EditProfileForm = ({
  values,
  errors,
  touched,
  setFieldValue,
  setFieldTouched,
  handleSubmit,
}) => {
  const onChange = React.useCallback(key => value => {
    setFieldValue(key, value);
  }, [setFieldValue]);

  const onBlur = React.useCallback(key => () => {
    setFieldTouched(key, true);
  }, [setFieldTouched]);

  return (
    <View style={styles.self}>
      <FieldWrapper style={styles.inputError} error={errors.displayName} touched={touched.displayName}>
        <Input
          style={styles.input}
          value={values.displayName}
          onChangeText={onChange('displayName')}
          onBlur={onBlur('displayName')}
          placeholder={t('name')}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.email} touched={touched.email}>
        <Input
          style={styles.input}
          value={values.email}
          onChangeText={onChange('email')}
          onBlur={onBlur('email')}
          placeholder={t('email')}
          keyboardType="email-address"
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.gender} touched={touched.gender}>
        <Input
          style={styles.input}
          value={values.gender}
          onChangeText={onChange('gender')}
          onBlur={onBlur('gender')}
          placeholder={t('gender')}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.birthdate} touched={touched.birthdate}>
        <DateTimeInput
          style={styles.input}
          value={values.birthdate}
          onChangeDate={onChange('birthdate')}
          onBlur={onBlur('birthdate')}
          placeholder={t('birthdate')}
          maximumDate={new Date()}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.interest} touched={touched.interest}>
        <Input
          style={styles.input}
          value={values.interest}
          onChangeText={onChange('interest')}
          onBlur={onBlur('interest')}
          placeholder={t('main interest')}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.country} touched={touched.country}>
        <Input
          style={styles.input}
          value={values.country}
          onChangeText={onChange('country')}
          onBlur={onBlur('country')}
          placeholder={t('country')}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.zipCode} touched={touched.zipCode}>
        <Input
          style={styles.input}
          value={values.zipCode}
          onChangeText={onChange('zipCode')}
          onBlur={onBlur('zipCode')}
          placeholder={t('zip code')}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.password} touched={touched.password}>
        <Input
          style={styles.input}
          secure
          value={values.password}
          onChangeText={onChange('password')}
          onBlur={onBlur('password')}
          placeholder={t('reset password')}
        />
      </FieldWrapper>

      <FieldWrapper style={styles.inputError} error={errors.passwordRepeat} touched={touched.passwordRepeat}>
        <Input
          style={styles.input}
          secure
          value={values.passwordRepeat}
          onChangeText={onChange('passwordRepeat')}
          onBlur={onBlur('passwordRepeat')}
          placeholder={t('repeat password')}
        />
      </FieldWrapper>

      <Button type="primary" onPress={handleSubmit}>
        <Text style={styles.signupBtn}>{t('save')}</Text>
      </Button>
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
  input: {
    marginBottom: scale(24)
  },
  inputError: {
    marginTop: scale(-18),
    marginBottom: scale(8),
    paddingLeft: scale(16),
    color: '#FF0000',
  },
  signupBtn: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

EditProfileForm.propTypes = {
  values: PropTypes.shape({
    displayName: PropTypes.string,
    email: PropTypes.string,
    birthdate: PropTypes.instanceOf(Date),
    interest: PropTypes.string,
    password: PropTypes.string,
    passwordRepeat: PropTypes.string,
  }),
  errors: PropTypes.shape({
    displayName: PropTypes.string,
    email: PropTypes.string,
    interest: PropTypes.string,
    password: PropTypes.string,
    passwordRepeat: PropTypes.string,
  }),
  touched: PropTypes.shape({
    displayName: PropTypes.bool,
    email: PropTypes.bool,
    interest: PropTypes.bool,
    password: PropTypes.bool,
    passwordRepeat: PropTypes.bool,
  }),
  setFieldValue: PropTypes.func,
  setFieldTouched: PropTypes.func,
  handleSubmit: PropTypes.func,
};

export default connect(null, dispatch => ({ dispatch }))(formDefinition(EditProfileForm));
