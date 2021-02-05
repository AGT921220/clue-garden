import React from 'react';
import { Image, Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Fonts } from '../../constants';
import { translate as t } from '../../intl';

import separator from '../../assets/line-arrow-brown.png';

const ProgressTrackerHeader = ({ level, done, total, user }) => {
    return (
        <View style={styles.self}>
            <Text style={styles.title}>{t('Progress')}</Text>
            <Image resizeMode="contain" style={styles.separator} source={separator} />
            <Text style={styles.progress}>{ user.allLevelsCompleted ?  t('All levels complete!') : (t('Level') + level) }</Text>

            <View style={styles.row}>
                <Text style={styles.challenges}>{t('Completed: ')}</Text>
                <Text style={styles.fraction}>{done}/{total}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    self: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: scale(8),
    },
    row: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-end',
        alignSelf: 'flex-end',
        marginTop: scale(24),
        paddingHorizontal: scale(8),
    },
    separator: {
        width: '80%',
        height: scale(25),
        marginBottom: scale(15),
        marginHorizontal: scale(50),
    },
    title: {
        fontFamily: Fonts.BOLD,
        fontSize: scale(24),
        textAlign: 'center',
        color: Colors.TITLES,
    },
    progress: {
        color: Colors.BROWN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(16),
        textAlign: 'center',
    },
    challenges: {
        color: Colors.BROWN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(14),

    },
    fraction: {
        color: Colors.BROWN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(14),
    },
});

ProgressTrackerHeader.propTypes = {
    level: PropTypes.number.isRequired,
    done: PropTypes.number.isRequired,
    total: PropTypes.number.isRequired,
};

export default ProgressTrackerHeader;
