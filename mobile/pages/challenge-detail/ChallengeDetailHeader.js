import React from 'react';
import { Dimensions, Text, View, StyleSheet, Image } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import capitalize from 'lodash/capitalize';

import { Colors, Dimen, Fonts } from '../../constants';
import { translate as t } from '../../intl';
import Button from '../../components/Button';
import Icon from '../../components/Icon';
import wisdom from '../../assets/icons/progress/wisdom.png';
import focus from '../../assets/icons/progress/focus.png';
import nature from '../../assets/icons/progress/nature.png';
import love from '../../assets/icons/progress/love.png';
import wonder from '../../assets/icons/progress/wonder.png';
import hope from '../../assets/icons/progress/hope.png';
import purity from '../../assets/icons/progress/purity.png';

import separator from '../../assets/line-arrow-brown.png';


const iconsMap = {
    wisdom,
    focus,
    nature,
    love,
    wonder,
    hope,
    purity,
}

const ChallengeDetailHeader = ({ style, goBack, topic, hideBack }) => {
    return (
        <View style={style}>
            <View style={styles.self}>
                <Button style={styles.back} type="flat" onPress={goBack} disabled={hideBack}>
                    {!hideBack && <Icon color={Colors.PRIMARY_TEXT} name="chevron-left" size={scale(20)} />}
                </Button>
                <View style={styles.row}>
                    <Text style={styles.topic}>{capitalize(t(topic))}</Text>
                </View>
                <Image resizeMode="contain" style={styles.separator} source={separator} />
                <Text style={styles.text}>{t('Inspiration for')}</Text>
                <Text style={styles.text}>{t('your journey')}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    self: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    back: {
        position: 'absolute',
        left: 0
    },
    row: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    title: {
        color: Colors.LIGHT_GREEN_TEXT,
        fontFamily: Fonts.LIGHT,
        fontSize: Dimen.FONT_SIZE_DEFAULT,
        textAlign: 'center',
    },
    topic: {
        color: Colors.DARK_GREEN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(24),
        textAlign: 'center',
    },
    iconContainer: {
        height: scale(28),
        width: scale(28),
        marginRight: scale(4),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    icon: {
        width: '100%',
        flex: 1
    },
    fraction: {
        color: Colors.LIGHT_GREEN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: Dimen.FONT_SIZE_DEFAULT,
    },
    separator: {
        width: '80%',
        height: scale(25),
        marginBottom: scale(10),
        marginHorizontal: scale(20)
    },
    text: {
        color: Colors.BROWN,
        fontFamily: Fonts.BOLD,
        fontSize: scale(14)
    }
});

ChallengeDetailHeader.propTypes = {
    style: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
    goBack: PropTypes.func.isRequired,
    topic: PropTypes.string.isRequired,
    hideBack: PropTypes.bool,
};

ChallengeDetailHeader.defaultProps = {
    style: {},
};

export default ChallengeDetailHeader;
