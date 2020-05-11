import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Text, View, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';
import capitalize from 'lodash/capitalize';

import { translate as t } from '../../intl';
import Button from '../../components/Button';
import Input from '../../components/Input';
import DropdownInput from '../../components/DropdownInput';
import FieldWrapper from '../../components/FieldWrapper';
import { Colors, Dimen, Fonts, Countries } from '../../constants';
import DateTimeInput from '../../components/DateTimeInput';
import formDefinition from './formDefinition';

const EditProfileForm = ({
  user,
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
      <Text style={styles.title}>Edit Profile</Text>
      <FieldWrapper error={errors.email} touched={touched.email} required>
        <Input
          style={styles.input}
          value={values.email}
          onChangeText={onChange('email')}
          onBlur={onBlur('email')}
          placeholder={t('Email')}
          keyboardType="email-address"
        />
      </FieldWrapper>

      <FieldWrapper error={errors.firstName} touched={touched.firstName} required>
        <Input
          style={styles.input}
          value={values.firstName}
          onChangeText={onChange('firstName')}
          onBlur={onBlur('firstName')}
          placeholder={t('Name')}
        />
      </FieldWrapper>

      <FieldWrapper error={errors.lastName} touched={touched.lastName} required>
        <Input
          style={styles.input}
          value={values.lastName}
          onChangeText={onChange('lastName')}
          onBlur={onBlur('lastName')}
          placeholder={t('Last name')}
        />
      </FieldWrapper>

      <FieldWrapper error={errors.gender} touched={touched.gender}>
        <DropdownInput
          style={styles.input}
          value={values.gender}
          onChangeValue={onChange('gender')}
          onBlur={onBlur('gender')}
          placeholder={t('Gender')}
          options={['', 'Male', 'Female', 'Prefer not to say']}
        />
      </FieldWrapper>

      <FieldWrapper error={errors.birthdate} touched={touched.birthdate}>
        <DateTimeInput
          style={styles.input}
          value={values.birthdate}
          onChangeDate={onChange('birthdate')}
          onBlur={onBlur('birthdate')}
          placeholder={t('Birthdate')}
          maximumDate={new Date()}
        />
      </FieldWrapper>

      <FieldWrapper error={errors.country} touched={touched.country} required>
        <DropdownInput
          style={styles.input}
          value={values.country}
          onChangeValue={onChange('country')}
          onBlur={onBlur('country')}
          placeholder={t('Country')}
          options={Countries}
        />
      </FieldWrapper>

      <FieldWrapper error={errors.zipCode} touched={touched.zipCode}>
        <Input
          style={styles.input}
          value={values.zipCode}
          onChangeText={onChange('zipCode')}
          onBlur={onBlur('zipCode')}
          placeholder={t('ZIP Code')}
        />
      </FieldWrapper>

      {
        user.providerId === 'password'
        ? <>
          <FieldWrapper error={errors.password} touched={touched.password}>
            <Input
              style={styles.input}
              secure
              value={values.password}
              onChangeText={onChange('password')}
              onBlur={onBlur('password')}
              placeholder={t('Password')}
              />
          </FieldWrapper>

          <FieldWrapper error={errors.passwordRepeat} touched={touched.passwordRepeat}>
            <Input
              style={styles.input}
              secure
              value={values.passwordRepeat}
              onChangeText={onChange('passwordRepeat')}
              onBlur={onBlur('passwordRepeat')}
              placeholder={t('Repeat password')}
              />
          </FieldWrapper>
        </>
        : <Text>{t(`Your authentication provider is ${capitalize(user.providerId)}. You can't change password`)}</Text>
      }

      <Button type="primary" style={styles.button} onPress={handleSubmit}>
        <Text style={styles.signupBtn}>{t('Save')}</Text>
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
    marginHorizontal: scale(64),
    paddingBottom: scale(200),
  },
  title: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: scale(24),
    alignSelf: 'center',
  },
  input: {
    marginBottom: scale(16)
  },
  button: {
    width: '50%',
    marginTop: scale(12),
  },
  signupBtn: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

EditProfileForm.propTypes = {
  values: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    email: PropTypes.string,
    birthdate: PropTypes.instanceOf(Date),
    password: PropTypes.string,
    passwordRepeat: PropTypes.string,
  }),
  errors: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    email: PropTypes.string,
    password: PropTypes.string,
    passwordRepeat: PropTypes.string,
  }),
  touched: PropTypes.shape({
    firstName: PropTypes.bool,
    lastName: PropTypes.bool,
    email: PropTypes.bool,
    password: PropTypes.bool,
    passwordRepeat: PropTypes.bool,
  }),
  setFieldValue: PropTypes.func,
  setFieldTouched: PropTypes.func,
  handleSubmit: PropTypes.func,
};

export default connect(null, dispatch => ({ dispatch }))(formDefinition(EditProfileForm));
