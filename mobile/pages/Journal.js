import React from 'react';
import { Image, ImageBackground, Text, StyleSheet, View, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { journalSelectors, JournalCreators, RoutingCreators } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';
import { FlatList } from 'react-native';

import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import JournalTile from './journal/JournalTile';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';

import separator from '../assets/line-arrow-brown.png';
import background from '../assets/line-background.png';


const Journal = ({ entries, dispatch }) => {
    React.useEffect(() => {
        dispatch(JournalCreators.requestSyncJournal());
    }, []);

    return (
        <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
            <ImageBackground style={styles.background} source={background} resizeMode="cover" >
                <TopBar />
                {/* <ContentContainer> */}
                <FlatList
                    ListHeaderComponent={<View style={styles.title}>
                        <Text style={styles.titleText}>{t('Journal')}</Text>
                        <Image resizeMode="contain" style={styles.separator} source={separator} />
                    </View>
                    }
                    style={styles.list}
                    data={entries}
                    keyExtractor={(item) => `entry-${item.id}`}
                    renderItem={({item, index}) => <JournalTile entry={item} index={index} />}
                    scrollEnabled
                />
                {/* </ContentContainer> */}
            </ImageBackground>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    background: {
        height: '100%',
        width: '100%',
    },
    self: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        minHeight: Dimensions.get('window').height
    },
    separator: {
        width: '80%',
        height: scale(25),
        marginHorizontal: scale(10),
    },
    title: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: scale(8),
        marginBottom: scale(4)
    },
    titleText: {
        color: Colors.TITLES,
        fontFamily: Fonts.BOLD,
        fontSize: scale(24),
    },
    list: {
        marginHorizontal: scale(16),
    },
});

const mapStateToProps = state => ({
    ...journalSelectors.selectJournalEntries(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(Journal);
