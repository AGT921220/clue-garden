import React from 'react';
import { Dimensions, FlatList, ImageBackground, Text, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { levelSelectors, progressSelectors, authSelectors, RoutingCreators } from '@clue-garden/core';

import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import Button from '../components/Button';
import { Colors,Fonts,Dimen } from '../constants';
import { translate as t } from '../intl';
import ProgressTrackerHeader from './progress-tracker/ProgressTrackerHeader';
import ProgressBar from './progress-tracker/ProgressBar';

import background from '../assets/line-background.png'

const DEVICE_HEIGHT = Dimensions.get('window').height;

const ProgressTracker = ({ navigation, level, progress: { done, total }, progressPerTopic = [], user= {},dispatch }) => {

    const goToCompletionCertificate = React.useCallback(() => {
        dispatch(RoutingCreators.navigate({ route: 'AllLevelsCompleted' }));
    }, [dispatch]);

    return (
        <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
            <ImageBackground style={styles.background} source={background} resizeMode="cover" >
                <TopBar navigation={navigation} />
                {/* <ContentContainer> */}
                <FlatList
                    contentContainerStyle={styles.self}
                    data={progressPerTopic}
                    renderItem={({ item, index }) =>
                        <ProgressBar
                            style={{
                                marginVertical: scale(16),
                                marginTop: index === 0 ? scale(6) : 0,
                            }}
                            {...item}
                        />
                    }
                    keyExtractor={item => item.name}
                    ListHeaderComponent={<ProgressTrackerHeader level={level} done={done} total={total} user={user} />}
                />
                {
                    user.allLevelsCompleted &&

                    <Button type="primary" style={styles.btnCompletion} onPress={goToCompletionCertificate}>
                        <Text style={styles.btnCompletionText}>{t('View completion certificate')}</Text>
                    </Button>
                }
                {/* </ContentContainer> */}
            </ImageBackground>
        </LinearGradient>
    );
}

const smallDevice = DEVICE_HEIGHT < 700;

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    self: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        paddingHorizontal: scale(32),
        paddingBottom: scale(100)
    },
    btnCompletion: {
        marginTop: scale(8),
        marginBottom: scale(smallDevice ? 100 : 120),
        paddingVertical: scale(4),
        paddingHorizontal: scale(32),
        alignSelf: 'center',
        position: 'relative'
    },
    btnCompletionText: {
        color: Colors.BTN_PRIMARY_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16),
    },
});

const mapStateToProps = state => ({
    level: levelSelectors.selectCurrentLevel(state),
    progress: progressSelectors.selectProgress(state),
    progressPerTopic: progressSelectors.selectProgressPerTopic(state),
    user: authSelectors.selectActiveUser(state),
})

const mapDispatchToProps = dispatch => ({ dispatch });


export default connect(mapStateToProps, mapDispatchToProps)(ProgressTracker);
