import React from 'react';
import { Dimensions, Image, ImageBackground, Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { connect } from 'react-redux';
import { challengesSelectors, ChallengesCreators, RoutingCreators, progressSelectors } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import { AntDesign } from '@expo/vector-icons';

import InspiringQuote from './challenge-detail/InspiringQuote';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import { Colors, Dimen, Fonts } from '../constants';
import ChallengeDetailHeader from './challenge-detail/ChallengeDetailHeader';
import { translate as t } from '../intl';

import background from '../assets/line-background.png';


const DEVICE_WIDTH = Dimensions.get('window').width;
const DEVICE_HEIGHT = Dimensions.get('window').height;

const ChallengeDetail = ({ challenge, dispatch, navigation }) => {
    const [activeStep, setActiveStep] = React.useState(0);
    let carouselRef = React.useRef(null).current;

    const goToChallenge = React.useCallback(() => {
        dispatch(ChallengesCreators.requestStartChallenge({ id: challenge.id }));
    }, [dispatch, challenge]);

    const goBack = React.useCallback(() => {
        dispatch(RoutingCreators.goBack());
    }, [dispatch]);

    return (
        <>
            <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
                <ImageBackground style={styles.background} source={background} resizeMode="cover" >
                    <TopBar />
                    <ContentContainer>
                        <ChallengeDetailHeader style={{ marginHorizontal: scale(0) }} goBack={goBack} hideBack topic={navigation.getParam('topic')} />
                        {
                            challenge
                                ? <>
                                    <Carousel
                                        ref={(c) => { carouselRef = c; }}
                                        layout={"default"}
                                        data={challenge.quotes}
                                        renderItem={({item, index}) => (
                                            <View style={styles.quote}>
                                                <InspiringQuote item={item} />
                                                {
                                                    index === 2 && <View style={styles.footer}>
                                                        <Button type="primary" style={styles.btn} onPress={goToChallenge}>
                                                            <Text style={styles.btnTextPrimary}>{t('View challenge')}</Text>
                                                        </Button>
                                                    </View>
                                                }
                                            </View>
                                        )}
                                        sliderHeight={DEVICE_HEIGHT * 0.5}
                                        sliderWidth={DEVICE_WIDTH}
                                        itemWidth={DEVICE_WIDTH}
                                        onSnapToItem={(index) => setActiveStep(index)}
                                    />
                                    {activeStep !== 0 && <View style={{position: 'absolute', top: '50%', left: 8 }}>
                                        <TouchableOpacity onPress={() => {
                                            const step = activeStep - 1;
                                            carouselRef._snapToItem(step)
                                        }}>
                                            <AntDesign
                                                name="leftcircle"
                                                size={32}
                                                color={'#C6BF81'}
                                            />
                                        </TouchableOpacity>
                                    </View>}
                                    {activeStep < (challenge.quotes.length - 1) && <View style={{position: 'absolute', top: '50%', right: 8 }}>
                                        <TouchableOpacity onPress={() => {
                                            const step = activeStep + 1;
                                            carouselRef._snapToItem(step)
                                        }}>
                                            <AntDesign
                                                name="rightcircle"
                                                size={32}
                                                color={'#C6BF81'}
                                            />
                                        </TouchableOpacity>
                                    </View>}
                                    <Pagination
                                        dotsLength={challenge.quotes.length}
                                        containerStyle={{position: "absolute", bottom: scale(5), alignSelf: 'center'}}
                                        activeDotIndex={activeStep}
                                        dotColor={'#C5BD83'}
                                        dotStyle={{
                                            width: 12,
                                            height: 12,
                                            borderRadius: 12
                                        }}
                                        carouselRef={carouselRef}
                                        inactiveDotColor={"transparent"}
                                        inactiveDotScale={1}
                                        inactiveDotStyle={{ borderColor: '#C5BD83', borderWidth: 1 }}
                                        animatedDuration={0}
                                        tappableDots
                                    />
                                </>
                                : <>
                                    <Text style={styles.placeholder}>{t('You\'ve completed all challenges in this level for')} {t(navigation.getParam('topic'))}!</Text>

                                    <Button type="primary" style={styles.placeholderBtn} onPress={goBack}>
                                        <Text style={styles.btnTextPrimary}>{t('Choose another')}</Text>
                                    </Button>
                                </>
                        }
                    </ContentContainer>
                </ImageBackground>
            </LinearGradient>
        </>
    );
}

const smallDevice = DEVICE_HEIGHT < 700;

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    footer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginTop: scale(smallDevice ? 12 : 32),
    },
    quote: {
        height: '100%',
        marginVertical: scale(smallDevice ? 20 : 50)
    },
    btn: {
        minWidth: 0,
        width: Dimensions.get('window').width / 2 - scale(20),
    },
    btnTextPrimary: {
        color: Colors.BTN_PRIMARY_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16),
    },
    btnTextSecondary: {
        color: Colors.BTN_PRIMARY,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16),
    },
    placeholder: {
        color: Colors.PRIMARY_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: Dimen.FONT_SIZE_DEFAULT,
        marginBottom: scale(16),
        textAlign: 'center',
        marginTop: scale(32),
        marginHorizontal: scale(8),
    },
    placeholderBtn: {
        alignSelf: 'center',
        marginTop: scale(32),
        minWidth: 0,
        width: Dimensions.get('window').width / 2 - scale(20),
    },
});

const mapStateToProps = (state, props) => ({
    challenge: challengesSelectors.makeSelectNextChallenge()(state, props),
    progress: progressSelectors.makeSelectProgressForTopic()(state, props),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeDetail);
