import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet, Dimensions } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import { Colors, Dimen, Fonts } from '../../constants';
import chevronUp from '../../assets/icons/chevron-up.png';
import chevronDown from '../../assets/icons/chevron-down.png';
import separator from '../../assets/line-arrow.png';
import AnalyticsClient from '../../libs/AnalyticsClient';

const SingleFaq = ({ item, expanded, toggleFn }) => {
    const onPress = async () => {
        if (!expanded) {
            await AnalyticsClient.logEvent('faq_question_id_view', {id: item.id});
        }
        toggleFn();
    }

    return (
        <>
            <TouchableOpacity style={[styles.titleContainer, expanded ? styles.containerMargined : null ]} onPress={onPress}>
                <View style={[styles.title]}>
                    <Text style={styles.titleText}>{t(item.question)}</Text>
                    <Text style={styles.titleIcon}> + </Text>
                </View>
            </TouchableOpacity>
            {
                expanded ?
                    <View style={styles.content}>
                        {item.special ? item.renderContent(styles.contentText) : <Text style={styles.contentText}>{t(item.answer)}</Text>}
                    </View> :
                    null
            }
        </>
    );
}
const DEVICE_WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
    containerMargined: {
        marginBottom: 0,
        borderBottomRightRadius: 0,
        borderBottomLeftRadius: 0,
    },
    titleContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: Colors.BTN_PRIMARY,
        marginHorizontal: scale(20),
        marginBottom: scale(15),
        borderRadius: scale(7),
    },
    separator: {
        width: scale((DEVICE_WIDTH) - scale(40)),
        height: scale(25)
    },
    title: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: scale(16),
        flex: 1,
    },
    greenBorder: {
        borderTopColor: Colors.GREEN_BORDER,
        borderTopWidth: scale(1),
    },
    titleText: {
        color: Colors.TEXT_INPUT_COLOR,
        fontFamily: Fonts.BOLD,
        fontSize: Dimen.FONT_SIZE_MEDIUM,
        paddingHorizontal: scale(10),
        flex: 1,
    },
    titleIcon: {
        color: Colors.TEXT_INPUT_COLOR,
        fontFamily: Fonts.BOLD,
        fontSize: scale(30),
    },
    circle: {
        height: scale(16),
        width: scale(16),
        borderColor: Colors.PRIMARY_TEXT,
        borderWidth: .5,
        borderRadius: scale(16) / 2,
        backgroundColor: 'transparent',
    },
    chevron: {
        height: scale(20),
        width: scale(20),
    },
    content: {
        paddingVertical: scale(6),
        paddingHorizontal: scale(12),
        backgroundColor: Colors.GREY,
        marginHorizontal: scale(20),
        marginVertical: 0,
    },
    contentText: {
        color: Colors.DARKISH_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: Dimen.FONT_SIZE_MEDIUM,
        padding: scale(5)
    },
});

SingleFaq.propTypes = {
    item: PropTypes.shape({
        question: PropTypes.string.isRequired,
        answer: PropTypes.string.isRequired,
    }).isRequired,
    expanded: PropTypes.bool.isRequired,
    toggleFn: PropTypes.func.isRequired,
};

export default SingleFaq;
