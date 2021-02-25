import React from 'react';
import { Text, View, StyleSheet, KeyboardAvoidingView } from 'react-native';
import PropTypes from 'prop-types';
import { scale, moderateScale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import FieldWrapper from '../../components/FieldWrapper';
import Button from '../../components/Button';
import ButtonRow from './login-form/ButtonRow';
import Input from '../../components/Input';
import Icon from '../../components/Icon';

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
                       onPressGoogle,
                       firstTime,
                       loginFirstTime,
                       login,
                       onChangeEmail,
                       onChangePassword
                   }) => {

    const onChange = React.useCallback(key => value => {
        setFieldValue(key, value);
    }, [setFieldValue]);

    const onBlur = React.useCallback(key => () => {
        setFieldTouched(key, true);
    }, [setFieldTouched]);

    if (firstTime) {
        onChangeEmail(values.email);
        onChangePassword(values.password);
    }

    return firstTime ?
        (

            <View style={styles.self}>
                <KeyboardAvoidingView behavior="position" contentContainerStyle={styles.topColK}>
                    <Text style={styles.createText}>{t('Create an account:')}</Text>
                    <FieldWrapper error={errors.email} touched={touched.email} >
                        <Input
                            value={values.email}
                            style={[styles.input, { marginBottom: scale(20) }]}
                            onChangeText={onChange('email')}
                            onBlurText={onBlur('email')}
                            placeholder={t('Email address')}
                            keyboardType="email-address"
                        />
                    </FieldWrapper>
                    <FieldWrapper error={errors.password} touched={touched.password} >
                        <Input
                            style={[styles.input, { marginBottom: 0 }]}
                            secure
                            value={values.password}
                            onChangeText={onChange('password')}
                            onBlurText={onBlur('password')}
                            placeholder={t('Password')}
                        />
                    </FieldWrapper>
                    <View style={styles.buttonContainer}>
                        {/*<Button onPress={onPressFacebook} style={styles.socialBtn}>*/}
                        {/*    <Icon name="facebook-f" size={scale(18)} color={Colors.WHITE} />*/}
                        {/*</Button>*/}
                        {/*<Button onPress={onPressGoogle} style={styles.socialBtn}>*/}
                        {/*    <Icon name="google" size={scale(18)} color={Colors.WHITE} />*/}
                        {/*</Button>*/}
                        <Button type="primary" onPress={loginFirstTime}>
                            <Text style={styles.loginBtn}>{t('Continue')}</Text>
                        </Button>
                    </View>
                    <Text style={styles.cards}>{t('* No credit cards required.')}</Text>
                </KeyboardAvoidingView>

                <View style={[styles.row, {
                    paddingTop: scale(150)
                }]}>



                    <Text style={styles.dontHaveAccount}>{t('Already have an account?')}</Text>
                    <Button style={styles.registerButton}
                            onPress={login}
                    >
                        <Text style={styles.register}>{t('Login')}</Text>
                    </Button>
                </View>
            </View>
        ) :
        (
            <View style={styles.self}>
                <FieldWrapper error={errors.email} touched={touched.email} >
                    <Input
                        value={values.email}
                        style={[styles.input, { marginBottom: scale(20) }]}
                        onChangeText={onChange('email')}
                        onBlurText={onBlur('email')}
                        placeholder={t('Email address')}
                        keyboardType="email-address"
                    />
                </FieldWrapper>
                <FieldWrapper error={errors.password} touched={touched.password} >
                    <Input
                        style={[styles.input, { marginBottom: 0 }]}
                        secure
                        value={values.password}
                        onChangeText={onChange('password')}
                        onBlurText={onBlur('password')}
                        placeholder={t('Password')}
                    />
                </FieldWrapper>
                <View style={styles.rowForgot}>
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
    input: {
        backgroundColor: Colors.WHITE_OPACITY,
    },
    createText: {
        color: Colors.WHITE,
        marginVertical: scale(5),
        fontFamily: Fonts.REGULAR
    },
    rowForgot: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    forgotPwd: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(14),
        marginBottom: scale(24),
        alignSelf: 'flex-end'
    },
    buttonContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        marginVertical: scale(10)
    },
    socialBtn: {
        backgroundColor: 'transparent',
        borderColor: Colors.WHITE,
        borderWidth: 1,
        height: scale(36),
        width: scale(36),
    },
    loginBtn: {
        color: Colors.BTN_PRIMARY_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(14),
    },
    cards: {
        textAlign: 'left',
        color: Colors.WHITE,
        fontSize: scale(10),
    },
    row: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: scale(36),
    },
    dontHaveAccount: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: moderateScale(16)
    },
    registerButton: {
        paddingVertical: scale(2),
        paddingHorizontal: scale(12),
        marginTop: scale(8),
        backgroundColor: Colors.WHITE,
        height: scale(36),
        width: scale(120),
        maxWidth: '100%',
    },
    register: {
        color: Colors.DARK_GREEN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(12)
    },
    topColK: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch'
    },
});

LoginForm.propTypes = {
    onPressEmail: PropTypes.func.isRequired,
    onPressFacebook: PropTypes.func.isRequired,
    onPressForgotPassword: PropTypes.func.isRequired,
    onPressGoogle: PropTypes.func.isRequired,
};

export default formDefinition(LoginForm);
