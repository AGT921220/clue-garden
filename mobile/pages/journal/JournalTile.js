import React from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import capitalize from 'lodash/capitalize';
import moment from 'moment';
import { scale } from 'react-native-size-matters';

import { translate as t } from '../../intl';
import { Colors, Fonts, Dimen } from '../../constants';

const NUM_OF_LINES = 5;

const JournalTile = ({ entry, index }) => {
    const [seeMore, setSeeMore] = React.useState(false);
    const [showMore, setShowMore] = React.useState(false);

    const onTextLayout = React.useCallback(e => {
        return setShowMore(e.nativeEvent.lines.length >= NUM_OF_LINES)
    }, [setShowMore]);

    return (
        <View style={styles.self}>
            <View style={styles.line} />
            <View style={styles.dateContainer}>
                {
                    entry.date && entry.date.toDate &&
                    <Text style={styles.date}>
                        {`${moment(entry.date.toDate()).format('MMM').toUpperCase()}\n`}
                        <Text style={styles.day}>{moment(entry.date.toDate()).format('D')}</Text>
                    </Text>
                }
            </View>
            <View style={{flex: 1}}>
                <View style={[styles.tile, (index % 2 !== 0) ? styles.pairTile : null]}>
                    <Text style={styles.title}>{`Level ${entry.level}: ${capitalize(entry.topic)}`}</Text>
                    <Text
                        onTextLayout={onTextLayout}
                        style={[styles.body, seeMore ? null : styles.bodyLimited]}
                    >
                        {entry.body}
                    </Text>
                    {showMore && <TouchableOpacity onPress={() => setSeeMore(!seeMore)}>
                        <Text style={styles.seeMore}>{seeMore ? t('Read less -') : t('Read more +')}</Text>
                    </TouchableOpacity>}
                </View>
                <View style={{ flex: 1, height: scale(16) }} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    self: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        position: 'relative',
    },
    line: {
        width: 1,
        backgroundColor: Colors.GREEN_TWO,
        left: scale(18),
        top: 0,
        bottom: -scale(8),
    },
    dateContainer: {
        backgroundColor: Colors.WHITE,
        borderWidth: 1,
        height: scale(36),
        width: scale(36),
        borderColor: Colors.GREEN_THREE,
        borderRadius: scale(36),
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(8),
    },
    date: {
        textAlign: 'center',
        color: Colors.GREEN_THREE,
        fontFamily: Fonts.EXTRA_BOLD,
        fontSize: scale(8)
    },
    day: {
        fontSize: scale(14)
    },
    tile: {
        padding: scale(14),
        borderRadius: scale(8),
        backgroundColor: Colors.GREEN_ONE,
        flex: 1,
    },
    pairTile: {
        backgroundColor: Colors.GREEN_TWO,
    },
    title: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD_ITALIC,
        fontSize: Dimen.FONT_SIZE_MEDIUM,
        marginBottom: scale(4)
    },
    body: {
        color: Colors.GREEN_FOUR,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(12),
    },
    bodyLimited: {
        maxHeight: scale(80),
    },
    seeMore: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        alignSelf: 'flex-start',
        marginVertical: scale(4)
    },
})

export default JournalTile;
