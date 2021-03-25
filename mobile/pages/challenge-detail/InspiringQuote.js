import React from 'react';
import { Dimensions,Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import capitalize from 'lodash/capitalize';

import { translate as t } from '../../intl';
import { Colors, Fonts } from '../../constants';

const { height, width } = Dimensions.get('window');


const InspiringQuote = ({ item }) => {
    return (
        <View style={styles.self}>
            <Text style={styles.titleText}>{capitalize(t(item.area))}</Text>
            <View style={styles.content}>
                <Text style={styles.body}>{t(item.quote)}</Text>
                <Text style={styles.author}>- {t(item.author)}</Text>
            </View>
        </View>
    );
}

const smallDevice = height < 700;

const styles = StyleSheet.create({
    self: {
        paddingHorizontal: scale(16),
        alignItems: 'center',
    },
    titleText: {
        color: Colors.TITLES,
        fontFamily: Fonts.EXTRA_BOLD,
        fontSize: scale(24),
        marginBottom: scale(smallDevice ? 12 : 36),
        textAlign: 'center',
    },
    content: {
        paddingBottom: scale(smallDevice ? 10 : 20),
        width: '80%',
    },
    body: {
        color: '#373532',
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16),
        marginBottom: 16,
    },
    author: {
        color: '#495D47',
        fontFamily: Fonts.BOLD,
        fontSize: scale(16),
        alignSelf: 'flex-end',
    },
});

InspiringQuote.propTypes = {
    item: PropTypes.shape({
        author: PropTypes.string.isRequired,
        area: PropTypes.string.isRequired,
        quote: PropTypes.string.isRequired,
    }).isRequired,
};

export default InspiringQuote;
