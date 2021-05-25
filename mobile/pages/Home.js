import React from 'react';
import { AsyncStorage, ImageBackground, Dimensions, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import moment from 'moment';
import { ProgressCreators, RoutingCreators, topicsSelectors, challengesSelectors, levelSelectors, progressSelectors, authSelectors,AuthCreators, ChallengesCreators } from '@clue-garden/core';
import { call, cancel, delay, fork, getContext, put, race, select, take } from 'redux-saga/effects';
import AlertModal from '../components/AlertModal';
import DecisionModal from '../components/DecisionModal';
import Roulette from './home/Roulette';
import TopBar from '../components/TopBar';
import Button from '../components/Button';
import ContentContainer from '../components/ContentContainer';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';
import { environment as env } from '../environment';
import background from '../assets/background.png';

const { height, width } = Dimensions.get('window');

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const Home = ({ dispatch, topics, activeUser, activeChallenge, progressPerTopic, level,navigation }) => {
    const [openAlertModal, setOpenAlertModal] = React.useState(false);
    const [openDailyModal, setOpenDailyModal] = React.useState(false);
    const [openDecisionModal, setOpenDecisionModal] = React.useState(false);
    const [openStartOverModal, setOpenStartOverModal] = React.useState(false);
    const pageRef = navigation.getParam('pageRef', '');
    const rouletteWidth = height < 700 ? height / 1.8 - scale(20) : width - scale(20);

    React.useEffect(() => {

        if(pageRef == 'need-plan'){
            // sync plan
            dispatch(AuthCreators.syncPlan());
        }

        if (activeUser && !activeUser.completedTutorial) {
            dispatch(RoutingCreators.navigate({ route: 'Tutorial' }));
        } else if (activeUser && activeChallenge) {
            dispatch(RoutingCreators.navigate({ route: 'Home' }));
            dispatch(RoutingCreators.resetStack({ route: 'Challenge' }));
        }
        else if(activeUser && activeUser.withPlan && availableTopics.length == 0 && level < 18){
            dispatch(ChallengesCreators.requestFinishChallenge());
        }
        
        //console.log(withPlan, availableTopics.length, level, activeChallenge);
    }, [activeChallenge, pageRef]);

    const didBlurSubscription = navigation.addListener(
        'willBlur',
        route => {
            if(route.action.routeName == 'Progress')
                dispatch(RoutingCreators.navigate({ route: route.action.routeName }));
        }
    );

    const availableTopics = React.useMemo(() =>
            progressPerTopic.filter(progress => progress.done < progress.total).map(progress => progress.name),
        [progressPerTopic]
    );

    const goToChallenge = React.useCallback(topic => {
        const withTrial = activeUser.withTrial;
        const withPlan = activeUser.withPlan;
        
        if(!withTrial && !withPlan){
            return dispatch(RoutingCreators.navigate({ route: 'NeedsPlan' }));
        }

        // if (availableTopics.length === 0  ) {
        //     if (level === 1) {
                
        //         return dispatch(RoutingCreators.navigate({ route: 'NeedsPlan' }));
        //     } else {
        //         return setOpenDecisionModal(true);
        //     }

        // }

        if (availableTopics.length === 0 && level === 18) {
            return setOpenDecisionModal(true);
        }

        // if (availableTopics.length === 0) {
        //     dispatch(ChallengesCreators.requestFinishChallenge());
        //     return;
        // }

        if (availableTopics.includes(topic)) {                
            if (activeUser.lastCompletedChallengeDate && moment(activeUser.lastCompletedChallengeDate.toDate()).isSame(moment(), 'day') && !env.testMode ) {
                return setOpenDailyModal(true);
            }
            dispatch(RoutingCreators.navigate({ route: 'ChallengeDetail', params: { topic } }));
        } else {
            setOpenAlertModal(true);
        }
    }, [level, activeUser, availableTopics]);

    const chooseOne = React.useCallback(() => {
        const idx = getRandomInt(0, (availableTopics.length - 1));
        const topic = availableTopics[idx];
        goToChallenge(topic);
    }, [availableTopics, dispatch]);

    const askForStartOver = React.useCallback(() => {
        setOpenDecisionModal(false);
        setOpenStartOverModal(true);
    }, [])

    const startOver = React.useCallback(() => {
        setOpenStartOverModal(false);
        dispatch(ProgressCreators.startOver());
    }, [])

    const goToJournal = React.useCallback(() => {
        setOpenDecisionModal(false);
        dispatch(RoutingCreators.navigate({ route: 'Journal' }));
    }, [])

    return (
        <>
            <ImageBackground style={styles.background} source={background} resizeMode="cover">
                <TopBar invertColors={true} />
                <SafeAreaView style={styles.self}>
                    <ContentContainer style={styles.content}>
                        <Text
                            style={[
                                styles.prompt,
                                {
                                    alignSelf: 'center',
                                    fontFamily: Fonts.SEMIBOLD,
                                }
                            ]}
                        >
                            {t('What do you want to explore today?')}
                        </Text>
                        <Roulette
                            width={rouletteWidth}
                            items={topics}
                            onPress={goToChallenge}
                            progressPerTopic={progressPerTopic}
                        />
                        <View style={styles.row}>
                            <Button type="primary" style={styles.btn} onPress={chooseOne}>
                                <Text style={styles.btnText}>{t('or let us choose for you')}</Text>
                            </Button>
                        </View>
                    </ContentContainer>
                </SafeAreaView>
            </ImageBackground>
            <AlertModal
                open={openAlertModal}
                title={t('Category complete')}
                subtitle={t('You\'ve already completed all the challenges in this category.')}
                okLabel={t('Continue')}
                close={() => setOpenAlertModal(false)}
            />
            <AlertModal
                open={openDailyModal}
                title={t('One challenge per day')}
                subtitle={t('Wait until tomorrow to choose your next challenge.')}
                okLabel={t('Continue')}
                close={() => setOpenDailyModal(false)}
            />
            <DecisionModal
                open={openDecisionModal}
                title={t('All levels complete')}
                subtitle={t('Please choose an option below:')}
                buttonsArray={[
                    { type: 'primary', onPress: askForStartOver, label: 'Start over' },
                    { type: 'primary', onPress: goToJournal, label: 'View journal' },
                ]}
                cancelLabel={t('Close window')}
                onCancel={() => setOpenDecisionModal(false)}
            />
            <DecisionModal
                open={openStartOverModal}
                title={t('Please note,')}
                subtitle={t('Your level will be reset back to 1 and the adventure will begin again.')}
                okLabel={t('Yes, let\'s do this!')}
                onAccept={startOver}
                cancelLabel={t('No, I\'ll do it later')}
                onCancel={() => setOpenStartOverModal(false)}
            />
        </>
    );
}

const smallDevice = height < 700;

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    self: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    content: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
    },
    prompt: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(smallDevice ? 14 : 16),
        marginBottom: scale(smallDevice? 10 : 40),
    },
    row: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: scale(smallDevice ? 5 : 40),
    },
    btn: {
        marginLeft: scale(8),
        paddingVertical: scale(4),
        backgroundColor: Colors.WHITE,
    },
    btnText: {
        color: Colors.BTN_PRIMARY,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(smallDevice ? 12 : 16),
    },
});

const mapStateToProps = state => ({
    activeUser: authSelectors.selectActiveUser(state),
    progressPerTopic: progressSelectors.selectProgressPerTopic(state),
    topics: topicsSelectors.selectTopics(state),
    activeChallenge: challengesSelectors.selectActiveChallenge(state),
    level: levelSelectors.selectCurrentLevel(state),
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapStateToProps, mapDispatchToProps)(Home);
