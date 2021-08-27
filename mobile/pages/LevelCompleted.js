import React, { useState, useEffect } from 'react';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';

import background from '../assets/levelCompleted-background.png';
import tick from '../assets/tick.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import useShare from '../hooks/useShare';


const image_to_share_source = 'https://firebasestorage.googleapis.com/v0/b/cluegarden-app.appspot.com/o/levelCompleteShare.png?alt=media&token=854558c1-920b-4c86-94d4-520e318f5249';

const LevelCompleted = ({ dispatch, level, navigation, levelDescription, prevDescription }) => {
    const noMoreLevels = navigation.getParam('noMoreLevels', false);

    const nextScreen = React.useCallback(() => {
        if (noMoreLevels) {
            dispatch(RoutingCreators.navigate({ route: 'AllLevelsCompleted' }));
        } else {
            dispatch(RoutingCreators.navigate({ route: 'WelcomeLevel' }));
        }
    }, [dispatch]);

    var share = useShare(image_to_share_source);

    return (
        <ImageBackground style={styles.background} source={background} resizeMode="cover">
            <SafeAreaView style={{ flex: 1 }}>
                <TopBar invertColors onlyLogo />
                <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
                    <View style={styles.self}>
                        <Text style={styles.title}>{t('Congratulations!')}</Text>
                        <View style={styles.levelContainer}>
                            <Text style={styles.levelLabel}>{t('level')}</Text>
                            <Text style={styles.levelNumber}>{level - (noMoreLevels ? 0 : 1)}</Text>
                        </View>
                        <Text style={styles.completedText}>{t('Completed')}</Text>
                        <View style={styles.challengesText}>
                            {prevDescription.map((item) => (
                                <View key={`level-item-${item}`} style={styles.row} style={[styles.text,
                                    {
                                        paddingLeft: scale(50),
                                        paddingRight: scale(50),
                                        fontSize: scale(20),
                                        paddingBottom: scale(0),
                                        marginBottom: scale(0),
                                        flexDirection: "row",
                                        alignItems: "flex-start"
                                    }]}>
                                    <Image style={styles.tick} source={tick} resizeMode='contain'></Image>
                                    <Text style={styles.challengeText}>{t(item)}</Text>
                                </View>
                            ))}
                        </View>
                        <View style={styles.btnContainer}>
                            <Button type="secondary" style={styles.button} onPress={nextScreen}>
                                <Text style={[styles.btnText, { fontSize: customScale(16) }]}>{t('On to the next level')}</Text>
                            </Button>
                        </View>
                        {/* <Text style={styles.socialText}>{t('Share the good news:')}</Text> */}
                        {/*    <View style={styles.socialContainer}>
                            <Button type="outline" style={[styles.button, styles.shareButton]} onPress={share}>
                                <Text style={[styles.btnText, { color: 'white', fontSize: customScale(16) }]}>{t('Share ClueGarden')}</Text>
                            </Button>
                        </View> */}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </ImageBackground>
    );
}

const { height } = Dimensions.get('window');
const adjustment = height < 700 ? 4 : 0
const customScale = (dim) => scale(dim - adjustment);

const styles = StyleSheet.create({
    background: {
        height: '100%',
        width: '100%',
        backgroundColor: '#78b464',
    },
    self: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: customScale(8),
    },
    title: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: customScale(25),
        marginBottom: customScale(53),
    },
    completedText: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: customScale(25),
        marginBottom: customScale(18),
    },
    text: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(Dimen.FONT_SIZE_DEFAULT),
        marginBottom: customScale(40),
    },
    levelContainer: {
        borderWidth: 3,
        borderColor: Colors.WHITE,
        paddingHorizontal: customScale(15),
        paddingTop: customScale(0),
        paddingBottom: customScale(8),
        borderRadius: customScale(24),
        marginBottom: customScale(15),
    },
    levelLabel: {
        color: Colors.WHITE,
        fontSize: customScale(36),
        textAlign: 'center',
        fontFamily: Fonts.BOLD,
        position: 'relative',
        top: customScale(14),
    },
    levelNumber: {
        color: Colors.WHITE,
        fontSize: customScale(80),
        textAlign: 'center',
        fontFamily: Fonts.EXTRA_BOLD,
    },
    button: {
        marginBottom: customScale(12),
        width: customScale(200),
        height: customScale(40)
    },
    shareButton: {
        borderColor: 'white',
        paddingVertical: customScale(6),
        paddingHorizontal: customScale(30),
    },
    btnText: {
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(Dimen.FONT_SIZE_DEFAULT),
        color: '#0071BB',
    },
    socialText: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: customScale(18),
        marginBottom: customScale(20),
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    btnContainer: {
        display: 'flex',
        flexDirection: 'column'
    },
    challengeText: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(18),
        marginBottom: customScale(5),
        alignSelf: "flex-start"
    },
    tick: {
        height: scale(10),
        width: scale(10),
        paddingHorizontal: scale(8),
        alignSelf: 'flex-start',
        marginRight: scale(5),
        marginTop: scale(10)
    },
    row: {
        display: 'flex',
        flexDirection: 'row',
    },
    challengesText:{
        paddingBottom: scale(50)
    }
});

const mapStateToProps = state => ({
    level: levelSelectors.selectCurrentLevel(state),
    levelDescription: state.level.description,
    prevDescription: state.level.prev_description
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(LevelCompleted);
