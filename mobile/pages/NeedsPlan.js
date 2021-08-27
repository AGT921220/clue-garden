import React from 'react';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet, Linking } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { FontAwesome5 } from '@expo/vector-icons';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';
import { useSafeArea } from 'react-native-safe-area-context';

import background from '../assets/background.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import useShare from '../hooks/useShare'
import welcomeLogo from '../assets/logo-and-name.png';

const NeedsPlan = ({ dispatch, level, navigation }) => {
    const nextScreen = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'Home'  ,params: { pageRef: 'need-plan' } }));
    }, [dispatch]);

    const share = useShare();

    const insets = useSafeArea();


    return (
        <ImageBackground style={styles.background} source={background} resizeMode="cover">
            <SafeAreaView style={{flex: 1, alignItems: 'center'}}>
                <View View style={[styles.exitContainer, { top: insets.top + scale(12) }]}>
                    <Button type="flat" onPress={nextScreen}>
                        <FontAwesome5
                          name="times"
                          size={32}
                          color="#F1FCC3"
                        />
                    </Button>
                </View>
                <View style={styles.logoContainer}>
                    <Image style={styles.logo} source={welcomeLogo} resizeMode="contain" />
                </View>
                <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
                    <View style={styles.self}>
                        <Text style={styles.levelLabel}>{t(`Free trial complete.`)}</Text>
                        <Text style={styles.textContainer}>
                        <Text style={styles.subtext}>{t('We hope you\'ve enjoyed your ')}</Text>
                        <Text style={[styles.subtext, { fontFamily: Fonts.BOLD }]}>{t('21 day ')}</Text>
                        <Text style={styles.subtext}>{t('free trial of ClueGarden.')}</Text>
                        </Text>

                        <Text style={styles.pickText}>{t('Please pick a plan in order to continue on your self-discovery adventure.')}</Text>
                        <Button type="secondary" style={styles.button} onPress={() => Linking.openURL('https://cluegarden.com/#pricing')}>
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
    exitContainer: {
        position: 'absolute',
        top: scale(12),
        left: scale(8),
        zIndex: 999,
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
        marginBottom: customScale(20)
    },
    textContainer:{
        marginTop: customScale(24),
        marginBottom: customScale(12),
        marginHorizontal: customScale(51)
    },
    subtext: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(18),
        textAlign: 'left',
        marginTop: customScale(24),
        marginBottom: customScale(12),
    },
    pickText: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(18),
        textAlign: 'left',
        marginTop: customScale(24),
        marginHorizontal: customScale(51),
    },
    button: {
        marginBottom: customScale(40),
        marginTop: customScale(80)
    },
    btnText: {
        fontFamily: Fonts.REGULAR,
        fontSize: customScale(16),
        color: Colors.DARK_GREEN_TEXT,
    },
});

const mapStateToProps = state => ({
    level: levelSelectors.selectCurrentLevel(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(NeedsPlan);
