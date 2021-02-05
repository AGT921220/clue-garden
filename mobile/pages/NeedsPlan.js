import React from 'react';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { FontAwesome5 } from '@expo/vector-icons';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';

import background from '../assets/tutorial-background.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import useShare from '../hooks/useShare'
import welcomeLogo from '../assets/logo-and-name.png';

const NeedsPlan = ({ dispatch, level, navigation }) => {
    const nextScreen = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'Home' }));
    }, [dispatch]);

    const share = useShare();

    return (
        <ImageBackground style={styles.background} source={background} resizeMode="cover">
            <SafeAreaView style={{flex: 1, alignItems: 'center'}}>
                <View style={styles.logoContainer}>
                    <Image style={styles.logo} source={welcomeLogo} resizeMode="contain" />
                </View>
                <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
                    <View style={styles.self}>
                        <Text style={styles.levelLabel}>{t(`21-day free trial`)}</Text>
                        <Text style={styles.text}>{t('complete')}</Text>
                        <Text style={styles.subtext}>{t('We hope you\'ve enjoyed your free trial of ClueGarden.')}</Text>
                        <Text style={styles.subtext}>{t('Please pick a plan in order to continue on your self-discovery adventure.')}</Text>
                        <Button type="secondary" style={styles.button} onPress={nextScreen}>
                            <Text style={styles.btnText}>{t('Continue')}</Text>
                        </Button>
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
    logoContainer: {
        marginTop: scale(40),
        marginBottom: scale(16),
        width: '75%',
        height: scale(80),
    },
    logo: {
        width: '100%',
        height: '100%'
    },
    text: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(20),
        marginBottom: customScale(30)
    },
    levelLabel: {
        color: Colors.WHITE,
        fontSize: customScale(28),
        textAlign: 'center',
        fontFamily: Fonts.BOLD,
        position: 'relative',
    },
    subtext: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(20),
        textAlign: 'center',
        marginTop: customScale(24),
        marginBottom: customScale(12),
        marginHorizontal: customScale(65)
    },
    button: {
        marginBottom: customScale(40),
        marginTop: customScale(40)
    },
    btnText: {
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(16),
        color: Colors.DARK_GREEN_TEXT,
    },
    exitContainer: {
        position: 'absolute',
        top: scale(32),
        left: scale(8),
        zIndex: 999,
    },
});

const mapStateToProps = state => ({
    level: levelSelectors.selectCurrentLevel(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(NeedsPlan);
