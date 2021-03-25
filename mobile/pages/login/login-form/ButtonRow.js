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
            {/*<Button  onPress={onPressFacebook} style={styles.socialBtn}>*/}
            {/*    <Icon name="facebook-f" size={scale(18)} color={Colors.WHITE} />*/}
            {/*</Button>*/}
            {/*<Button  onPress={onPressGoogle} style={styles.socialBtn}>*/}
            {/*    <Icon name="google" size={scale(18)} color={Colors.WHITE} />*/}
            {/*</Button>*/}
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
    }
});

ButtonRow.propTypes = {
    onPressFacebook: PropTypes.func.isRequired,
    onPressGoogle: PropTypes.func.isRequired,
    onPressEmail: PropTypes.func.isRequired,
};

export default ButtonRow;
