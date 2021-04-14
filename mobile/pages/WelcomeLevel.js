import React from 'react';
import { ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';

import background from '../assets/background.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import useShare from '../hooks/useShare'

const image_to_share_source = 'https://firebasestorage.googleapis.com/v0/b/cluegarden-app.appspot.com/o/welcomeLevelShare.png?alt=media&token=eb8e1cfb-7d7a-46b1-877e-3909da6f521c';

const WelcomeLevel = ({ dispatch, level, levelDescription }) => {
    const goHome = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'Home' }));
    }, [dispatch]);

    var share = useShare(image_to_share_source);

    return (
        <ImageBackground style={styles.background} source={background} resizeMode="cover">
            <SafeAreaView style={{ flex: 1 }}>
                <TopBar invertColors onlyLogo />
                <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
                    <View style={styles.self}>
                        <Text style={styles.title}>{t('Welcome to')}</Text>
                        <View style={styles.levelContainer}>
                            <Text style={styles.levelLabel}>{t('level')}</Text>
                            <Text style={styles.levelNumber}>{level}</Text>
                        </View>
                        <View style={styles.info}>
                            <Text style={[styles.text, {
                                fontFamily: Fonts.BOLD,
                                fontSize: scale(18),
                                paddingTop: scale(15),
                                paddingBottom: scale(10),
                                paddingHorizontal: scale(0)
                            }]}>
                                {t('Here you will:')}
                            </Text>
                            {levelDescription.map((item) => (
                                <Text key={`level-item-${item}`} style={[styles.text,
                                    {
                                        paddingLeft: scale(0),
                                        fontSize: scale(20),
                                        paddingBottom: scale(0),
                                        flexDirection: "row",
                                        alignItems: "flex-start"
                                    }]}>
                                    
                                    <Text style={styles.text}>{'\u2022 '}</Text>
                                    <Text style={styles.text}>{t(item)}</Text>
                                </Text>
                            ))}
                        </View>
                        <Button type="secondary" style={styles.button} onPress={goHome}>
                            <Text style={styles.btnText}>{t('Begin')}</Text>
                        </Button>
                {/*        <Button type="outline" style={styles.shareButton} onPress={share}>
                            <Text style={[styles.btnText, { color: 'white', fontSize: customScale(16) }]}>{t('Share ClueGarden')}</Text>
                        </Button> */}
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
        paddingTop: customScale(20),
    },
    title: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: customScale(32),
        marginBottom: customScale(20),
    },
    info: {
        width: '80%',
        marginBottom: customScale(20),
    },
    text: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(18),
    },
    levelContainer: {
        borderWidth: 3,
        borderColor: Colors.WHITE,
        paddingHorizontal: customScale(15),
        paddingTop: customScale(0),
        paddingBottom: customScale(8),
        borderRadius: customScale(24),
        marginBottom: customScale(15),
        marginTop: customScale(15),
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
        marginBottom: customScale(40),
        width: scale(120),
        minWidth: '10%',
        height: customScale(33)
    },
    btnText: {
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(15),
        color: '#78b464',
    },
    socialText: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: customScale(18),
        marginBottom: customScale(20),
    },
    socialLogo: {
        height: customScale(32),
        width: customScale(32),
    },
    shareButton: {
        marginBottom: customScale(12),
        width: customScale(200),
        height: customScale(40),
        borderColor: 'white',
        paddingVertical: customScale(6),
        paddingHorizontal: customScale(30),
    },
});

const mapStateToProps = state => ({
    level: levelSelectors.selectCurrentLevel(state),
    levelDescription: state.level.description,
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(WelcomeLevel);
