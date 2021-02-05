import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Text, View, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import Button from '../../components/Button';
import Input from '../../components/Input';
import FieldWrapper from '../../components/FieldWrapper';
import { Colors, Dimen, Fonts, Countries } from '../../constants';
import DropdownInput from '../../components/DropdownInput';
import DateTimeInput from '../../components/DateTimeInput';
import formDefinition from './formDefinition';

const SignupForm = ({
                        values,
                        errors,
                        touched,
                        setFieldValue,
                        setFieldTouched,
                        handleSubmit,
                        goBack,
                        firstTime,
                        firstTimePassword,
                        firstTimeMail,
                        firstTimeName
                    }) => {
    const [hasFilled, setHasFilled] = useState(false);

    const onChange = React.useCallback(key => value => {
        setFieldValue(key, value);
    }, [setFieldValue]);

    const onBlur = React.useCallback(key => () => {
        setFieldTouched(key, true);
    }, [setFieldTouched]);

    if (firstTime && !hasFilled) {
        values.email = firstTimeMail;
        values.password = firstTimePassword;
        values.passwordRepeat = firstTimePassword;
        values.firstName = firstTimeName;
        setHasFilled(true);
    }

    return (
        <View style={styles.self}>

            <FieldWrapper error={errors.email} touched={touched.email} required>
                {!firstTime && <Input
                    style={styles.input}
                    value={values.email}
                    onChangeText={onChange('email')}
                    onBlur={onBlur('email')}
                    placeholder={t('Email')}
                    keyboardType="email-address"
                />}
            </FieldWrapper>

            <View style={styles.nameContainer}>
                <FieldWrapper error={errors.firstName} touched={touched.firstName} required>
                    <Input
                        style={[styles.input, styles.nameInput]}
                        value={values.firstName}
                        onChangeText={onChange('firstName')}
                        onBlur={onBlur('firstName')}
                        placeholder={t('Name')}
                    />
                </FieldWrapper>
                <FieldWrapper error={errors.lastName} touched={touched.lastName} >
                    <Input
                        style={[styles.input, styles.lastnameInput]}
                        value={values.lastName}
                        onChangeText={onChange('lastName')}
                        onBlur={onBlur('lastName')}
                        placeholder={t('Last name')}
                    />
                </FieldWrapper>
            </View>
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
            <FieldWrapper error={errors.birthdate} touched={touched.birthdate} required>
                <DateTimeInput
                    style={styles.input}
                    value={values.birthdate}
                    onChangeDate={onChange('birthdate')}
                    onBlur={onBlur('birthdate')}
                    placeholder={t('Birthdate')}
                    maximumDate={new Date()}
                />
            </FieldWrapper>
            <FieldWrapper error={errors.country} touched={touched.country} >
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
            {!firstTime &&
            <FieldWrapper error={errors.password} touched={touched.password} required>
                <Input
                    style={styles.input}
                    secure
                    value={values.password}
                    onChangeText={onChange('password')}
                    onBlur={onBlur('password')}
                    placeholder={t('Password')}
                />
            </FieldWrapper>
            }
            {!firstTime &&
            <FieldWrapper error={errors.passwordRepeat} touched={touched.passwordRepeat} required>
                <Input
                    style={styles.input}
                    secure
                    value={values.passwordRepeat}
                    onChangeText={onChange('passwordRepeat')}
                    onBlur={onBlur('passwordRepeat')}
                    placeholder={t('Repeat password')}
                />
            </FieldWrapper>
            }
            <Text style={styles.fieldsRequired}>{t('*All fields are required.')}</Text>
            <View style={styles.buttonContainer}>
                {firstTime &&
                <Button type="primary" style={styles.backButton} onPress={goBack}>
                    <Text style={styles.backButtonText}>{t('Back')}</Text>
                </Button>
                }
                <Button type="primary" style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.signupBtn}>{firstTime ? t('Finish') : t('Save')}</Text>
                </Button>
            </View>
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
        marginHorizontal: scale(48),
        paddingBottom: scale(20),
    },
    input: {
        marginBottom: scale(16),
        backgroundColor: Colors.WHITE_OPACITY,
    },
    nameContainer: {
        display: 'flex',
        flexDirection: 'row',
    },
    nameInput: {
        width: scale(100),
    },
    lastnameInput: {
        marginHorizontal: scale(20),
        width: scale(130),
    },
    fieldsRequired: {
        color: Colors.WHITE,
        textAlign: 'right',
        fontSize: scale(10)
    },
    button: {
        width: '50%',
        marginTop: scale(8),
    },
    backButton: {
        width: '50%',
        marginTop: scale(8),
        backgroundColor: Colors.WHITE,
        marginHorizontal: scale(5)
    },
    backButtonText: {
        color: Colors.DARK_GREEN_TEXT
    },
    buttonContainer: {
        display: 'flex',
        flexDirection: 'row',
    },
    signupBtn: {
        color: Colors.BTN_PRIMARY_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16),
    },
});

SignupForm.propTypes = {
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

export default connect(null, dispatch => ({ dispatch }))(formDefinition(SignupForm));
