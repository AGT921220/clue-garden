import React from 'react';
import { Image, ImageBackground, Text, Keyboard, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { AppError, ErrorCreators, FeedbackCreators, RoutingCreators, authSelectors } from '@clue-garden/core';
import { environment as env } from '../environment';
import background from '../assets/background.png';
import plusTen from '../assets/icon-notebook.png';
import InputAccessoryView from '../components/InputAccessoryView';
import Button from '../components/Button';
import { KeyboardAvoidingViewAndroid, KeyboardAvoidingViewIos } from '../components/PlatformSpecificKeyboardAvoidingViews';
import TopBar from '../components/TopBar';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';
import LongTextInput from '../components/LongTextInput';
// import { selectors as authSelectors } from './selectors';

const ChallengeFeedback = ({ dispatch, navigation, activeUser }) => {
    const inputAccessoryViewId = 'f019f5e4-91c9-4cf8-a87e-bfb4ae9365e0';
    const [feedback, setFeedback] = React.useState('');
    const [sent, setSent] = React.useState(false);
    const levelUp = navigation.getParam('levelUp', false);
    const noMoreLevels = navigation.getParam('noMoreLevels', false);
//    const withPlan = navigation.getParam('withPlan', false);
    const withPlan = activeUser.withPlan;
    const withTrial = activeUser.withTrial;
    
    const sendFeedback = React.useCallback(() => {
        if (feedback.length) {
            setSent(true);
            dispatch(FeedbackCreators.sendFeedback({ body: feedback }));
        } else {
            dispatch(ErrorCreators.error(new AppError('You cannot submit empty feedback')));
        }
    }, [feedback, dispatch]);

    const hideKeyboard = React.useCallback(() => {
        Keyboard.dismiss();
    }, [dispatch]);

    const skip = React.useCallback(() => {
        dispatch(FeedbackCreators.cancelFeedback());
        // Bypass NeedsPlan after completing first level.

        // if(env.testMode == true) {
        //     dispatch(RoutingCreators.navigate({ route: 'LevelCompleted', params: { noMoreLevels } }));
        //     return
        // }
        
        // Comentar el if abajo para ver pantalla de LevelCompleted.
        if (levelUp && !withPlan) {
            dispatch(RoutingCreators.navigate({ route: 'NeedsPlan'}))
        } else if (levelUp || noMoreLevels) {
            dispatch(RoutingCreators.navigate({ route: 'LevelCompleted', params: { noMoreLevels } }));
        } else {
            dispatch(RoutingCreators.navigate({ route: 'Progress' }));
        }
        
    }, [dispatch, levelUp, withPlan, noMoreLevels]);

    const goToProgress = React.useCallback(() => {
        if (levelUp && !withPlan) {
            dispatch(RoutingCreators.navigate({ route: 'NeedsPlan'}))
        } else if (levelUp || noMoreLevels) {
            dispatch(RoutingCreators.navigate({ route: 'LevelCompleted', params: { noMoreLevels } }));
        } else {
            dispatch(RoutingCreators.navigate({ route: 'Progress' }));
        }
    }, [dispatch, levelUp, withPlan, noMoreLevels]);


    return (
        <ImageBackground style={styles.background} source={background} resizeMode="cover">
            <SafeAreaView style={{flex: 1}}>
                <TopBar invertColors onlyLogo />
                <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
                    <KeyboardAvoidingViewIos behavior="position">
                        <View style={styles.self}>
                            <Image
                                style={styles.plusTen}
                                source={plusTen}
                                resizeMode="contain"
                            />

                            <Text style={styles.niceJob}>{t('Nice job!')}</Text>

                            <View style={styles.reflectContainer}>
                                <Text style={styles.reflectTitle}>{t('Reflect on this challenge')}</Text>
                                <Text style={styles.reflectBody}>{t('Record any thoughts or feelings you experienced.')}</Text>
                                <Text style={styles.reflectBody}>{t('Your journal is personal and private!')}</Text>
                            </View>

                            <KeyboardAvoidingViewAndroid
                                behavior="padding"
                                style={{
                                    height: scale(140),
                                    alignSelf: 'stretch',
                                    marginBottom: scale(40),
                                }}
                                contentContainerStyle={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'stretch',
                                    alignSelf: 'stretch',
                                    height: scale(140),
                                }}
                            >
                                <LongTextInput
                                    value={feedback}
                                    onChangeText={setFeedback}
                                    editable={!sent}
                                    inputAccessoryViewId={inputAccessoryViewId}
                                />
                            </KeyboardAvoidingViewAndroid>

                            {
                                sent ?
                                    <>
                                        <Text style={[styles.reflectTitle, { fontSize: scale(16), marginBottom: scale(16) }]}>{t('Your entry has been submitted.')}</Text>

                                        <Button type="outline" style={styles.outlineBtn} onPress={goToProgress}>
                                            <Text style={[styles.altBtnText, { fontFamily: Fonts.REGULAR, fontSize: scale(14) }]}>{t('View my progress')}</Text>
                                        </Button>
                                    </> :
                                    <>
                                        <Button type="secondary" onPress={sendFeedback} style={styles.button}>
                                            <Text style={styles.btnText}>{t('Submit journal entry')}</Text>
                                        </Button>

                                        <View style={styles.row}>
                                            <Button type="flat" style={{ paddingHorizontal: 0, marginLeft: scale(4) }} onPress={skip}>
                                                <Text style={styles.altBtnText}>{t('or skip')}</Text>
                                            </Button>
                                        </View>
                                    </>
                            }
                        </View>
                    </KeyboardAvoidingViewIos>
                </ScrollView>
            </SafeAreaView>
            <InputAccessoryView nativeId={inputAccessoryViewId} onPressDone={hideKeyboard} />
        </ImageBackground>
    );
}

const { height } = Dimensions.get('window');

const adjustment = height < 700 ? 4 : 0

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
        marginVertical: scale(20)
    },
    plusTen: {
        height: scale(64),
        width: scale(64),
        marginTop: scale(16),
        marginBottom: scale(8),
    },
    niceJob: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: scale(32 - adjustment),
    },
    reflectContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        alignSelf: 'stretch',
        marginTop: scale(40),
        marginBottom: scale(10),
        paddingHorizontal: scale(16),
        marginHorizontal: scale(8)
    },
    reflectTitle: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: scale(18),
        marginVertical: scale(4)
    },
    reflectBody: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(12),
    },
    button: {
        paddingVertical: scale(8 - adjustment),
        marginTop: scale(24)
    },
    btnText: {
        color: Colors.DARK_GREEN_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16),
        paddingHorizontal: scale(4),
    },
    row: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    altBtnText: {
        color: Colors.WHITE,
        fontFamily: Fonts.BOLD,
        fontSize: scale(12),
    },
    outlineBtn: {
        borderColor: Colors.WHITE,
        paddingHorizontal: scale(16),
        marginBottom: scale(8),
    },
});

const mapStateToProps = state => ({
    activeUser: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeFeedback);
