import React from 'react';
import Constants from 'expo-constants';
import { Text, ScrollView, StyleSheet, View, Image, TouchableOpacity, Dimensions, ImageBackground } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { progressSelectors, authSelectors, levelSelectors, settingsSelectors, SettingsCreators, RoutingCreators, AuthCreators } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import Button from '../components/Button';
import { Colors, Fonts, Dimen } from '../constants';
import { translate as t } from '../intl';
import chevronRight from '../assets/icons/chevron-right.png';
import ReminderSettings from '../components/ReminderSettings';

import background from '../assets/line-background.png';

const UserProfile = ({ completedChallenges, levelsCompleted, settings, user = {}, dispatch }) => {
    const updateSetting = React.useCallback(key => value => {
        dispatch(SettingsCreators.requestUpdateSettings({ [key]: value }));
    }, [dispatch]);

    const goToEditProfile = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'EditProfile' }));
    }, [dispatch]);

    const goToTerms = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'Terms' }));
    }, [dispatch]);

    const goToPrivacy = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'Privacy' }));
    }, [dispatch]);

    const goToCompletionCertificate = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'AllLevelsCompleted' }));
    }, [dispatch]);

    const logout = React.useCallback(() => {
        dispatch(AuthCreators.requestLogout());
    }, [dispatch]);

    return (
        <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
            <ImageBackground style={styles.background} source={background} resizeMode="cover" >
                <TopBar />
                <ScrollView contentContainerStyle={styles.self}>
                    <Text style={styles.displayName}>{user.displayName && user.displayName.replace('/', ' ')}</Text>
                    <Text style={styles.email}>{user.email}</Text>
                    <View style={styles.box}>
                        <View style={styles.boxCol}>
                            <Text style={styles.boxColMainContent}>{completedChallenges}</Text>
                            <Text style={styles.boxColSecondaryContent}>{t(`${completedChallenges !== 1 ? 'challenges' : 'challenge'} completed`)}</Text>
                        </View>
                        <View style={styles.separator}></View>
                        <View style={styles.boxCol}>
                            <Text style={styles.boxColMainContent}>{user.journalEntriesCount || 0}</Text>
                            <Text style={styles.boxColSecondaryContent}>{t(`journal\n${user.journalEntriesCount !== 1 ? 'entries' : 'entry'}`)}</Text>
                        </View>
                        <View style={styles.separator}></View>
                        <View style={styles.boxCol}>
                            <Text style={styles.boxColMainContent}>{levelsCompleted}</Text>
                            <Text style={styles.boxColSecondaryContent}>{t(`${levelsCompleted !== 1 ? 'levels' : 'level'} completed`)}</Text>
                        </View>
                    </View>
                    <View style={styles.btnsContainer}>
                        {/* <TouchableOpacity style={styles.optionRow} onPress={goToEditProfile}>
                            <Text style={styles.bulletPoint}>{'\u2B24'}</Text>
                            <Text style={styles.optionText}>{t('Edit profile information')}</Text>
                            <Image style={styles.chevron} resizeMode="contain" source={chevronRight}></Image>
                        </TouchableOpacity> */}
                        <TouchableOpacity style={styles.optionRow} onPress={goToTerms}>
                            <Text style={styles.bulletPoint}>{'\u2B24'}</Text>
                            <Text style={styles.optionText}>{t('Terms & Conditions')}</Text>
                            <Image style={styles.chevron} resizeMode="contain" source={chevronRight}></Image>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.optionRow} onPress={goToPrivacy}>
                            <Text style={styles.bulletPoint}>{'\u2B24'}</Text>
                            <Text style={styles.optionText}>{t('Privacy Policy')}</Text>
                            <Image style={styles.chevron} resizeMode="contain" source={chevronRight}></Image>
                        </TouchableOpacity>
                    </View>
                    {
                        user.allLevelsCompleted && <>
                            <View style={styles.divisor}>
                                <View style={styles.divisorLine}></View>
                                <Text style={styles.divisorText}>{t('All levels complete')}</Text>
                                <View style={styles.divisorLine}></View>
                            </View>
                            <Button type="primary" style={styles.btnCompletion} onPress={goToCompletionCertificate}>
                                <Text style={styles.btnCompletionText}>{t('View completion certificate')}</Text>
                            </Button>
                        </>
                    }
                    {/*
        <View style={styles.divisor}>
          <View style={styles.divisorLine}></View>
          <Text style={styles.divisorText}>{t('Reminder settings')}</Text>
          <View style={styles.divisorLine}></View>
        </View>

        <ReminderSettings
          style={{ marginHorizontal: scale(32) }}
          settings={settings}
          updateSetting={updateSetting}
        /> */}
                    <Button type="primary" style={styles.btn} onPress={logout}>
                        <Text style={styles.btnText}>{t('Log out')}</Text>
                    </Button>
                    <Text style={styles.versionText}>{`v. ${Constants.nativeBuildVersion}`}</Text>
                </ScrollView>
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
    displayName: {
        color: Colors.BTN_PRIMARY,
        fontFamily: Fonts.BOLD,
        fontSize: scale(28),
        marginTop: scale(8),
    },
    email: {
        color: Colors.LIGHT_GREEN_TEXT,
        fontFamily: Fonts.BOLD,
        fontSize: scale(18),
    },
    box: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'stretch',
        backgroundColor: Colors.LIGHT_GREEN_TEXT,
        borderRadius: scale(16),
        marginTop: scale(32),
    },
    boxCol: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '30%',
        paddingHorizontal: scale(8),
        paddingVertical: scale(16),
    },
    boxColMainContent: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: scale(32),
    },
    boxColSecondaryContent: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(14),
        textAlign: 'center',
        lineHeight: scale(14),
    },
    separator: {
        marginVertical: scale(16),
        backgroundColor: Colors.WHITE,
        width: 1,
    },
    btnsContainer: {
        display: "flex",
        flexDirection: 'column',
        paddingVertical: scale(18),
        alignSelf: 'stretch',
    },
    optionRow: {
        paddingHorizontal: scale(60),
        paddingVertical: scale(10),
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch'
    },
    bulletPoint: {
        color: '#ADA572',
        fontSize: scale(5),
        paddingVertical: scale(4),
        paddingHorizontal: scale(5)
    },
    optionText: {
        color: '#ADA572',
        fontFamily: Fonts.REGULAR,
        fontSize: scale(14),
    },
    chevron: {
        height: scale(20),
        width: scale(20),
        marginLeft: 'auto'
    },
    divisor: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    divisorLine: {
        height: .5,
        backgroundColor: Colors.PRIMARY_TEXT,
        flex: 1,
        marginHorizontal: scale(16),
    },
    divisorText: {
        color: Colors.BTN_PRIMARY,
        fontFamily: Fonts.BOLD,
        fontSize: scale(14),
    },
    btnCompletion: {
        marginTop: scale(8),
        marginBottom: scale(40),
        paddingVertical: scale(4),
        paddingHorizontal: scale(32)
    },
    btnCompletionText: {
        color: Colors.BTN_PRIMARY_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(12),
    },
    btn: {
        marginTop: scale(16),
        marginBottom: scale(10)
    },
    btnText: {
        color: Colors.BTN_PRIMARY_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: Dimen.FONT_SIZE_DEFAULT,
    },
    versionText: {
        color: '#ADA572',
        fontFamily: Fonts.REGULAR,
        fontSize: scale(13),
    },
});

const mapStateToProps = state => ({
    completedChallenges: progressSelectors.selectCompletedChallenges(state),
    levelsCompleted: levelSelectors.selectCurrentLevel(state) - 1,
    settings: settingsSelectors.selectSettings(state),
    user: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(UserProfile);
