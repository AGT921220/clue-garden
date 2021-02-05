import React from 'react'
import { connect } from 'react-redux';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, View, StyleSheet } from 'react-native';
import { useSafeArea } from 'react-native-safe-area-context';
import { RoutingCreators, AuthCreators, authSelectors } from '@clue-garden/core';
import { FontAwesome5 } from '@expo/vector-icons';
import { scale } from 'react-native-size-matters';
import Carousel, { Pagination } from 'react-native-snap-carousel';

import background from '../assets/tutorial-background.png';
import finalLogo from '../assets/tutorial/final-logo.png';
import Button from '../components/Button';
import { translate as t } from '../intl';
import { Colors, Fonts } from '../constants';
import AnalyticsClient from '../libs/AnalyticsClient';

import step1 from '../assets/tutorial/tutorial-1.png';
import step2 from '../assets/tutorial/tutorial-2.png';
import step3 from '../assets/tutorial/tutorial-3.png';
import step4 from '../assets/tutorial/tutorial-4.png';
import step5 from '../assets/tutorial/tutorial-5.png';

const steps = [
    step1,
    step2,
    step3,
    step4,
    step5,
]

const DEVICE_HEIGHT = Dimensions.get('window').height;
const DEVICE_WIDTH = Dimensions.get('window').width;

const Tutorial = ({ dispatch, activeUser }) => {
    const insets = useSafeArea();
    const [activeStep, setActiveStep] = React.useState(0);
    const carouselRef = React.useRef(null);

    const goBack = React.useCallback(async () => {
        dispatch(RoutingCreators.goBack());
        if (!activeUser.completedTutorial) {
            await AnalyticsClient.logEvent('completed_tutorial');
            dispatch(AuthCreators.completeTutorial());
            dispatch(RoutingCreators.navigate({ route: 'WelcomeLevel' }));
        } else {
            dispatch(RoutingCreators.navigate({ route: 'Home' }));
        }
    }, [dispatch]);

    const goHome = React.useCallback(() => {
        dispatch(RoutingCreators.goBack());
        if (!activeUser.completedTutorial) {
            dispatch(AuthCreators.completeTutorial());
            dispatch(RoutingCreators.navigate({ route: 'WelcomeLevel' }));
        } else {
            dispatch(RoutingCreators.navigate({ route: 'Home' }));
        }
    }, [dispatch]);

    return (
        <ImageBackground style={styles.background} source={background} resizeMode="cover">
            <View style={styles.self}>
                {/* <View View style={[styles.exitContainer, { top: insets.top + scale(12) }]}>
          <Button type="flat" onPress={goBack}>
            <FontAwesome5
              name="times"
              size={32}
              color="#FFFFFF"
            />
          </Button>
        </View> */}
                <Carousel
                    ref={(c) => { carouselRef.current = c; }}
                    layout={"default"}
                    data={[...steps, null]}
                    keyExtractor={(item, index) => `tutorial-carousel-${index}`}
                    renderItem={({item}) => (
                        item
                            ? <Image style={styles.background} source={item} resizeMode="cover" />
                            : <View style={styles.self}>
                                <View style={styles.logoContainer}>
                                    <Image style={styles.logo} source={finalLogo} resizeMode="contain" />
                                </View>
                                <View style={styles.content}>
                                    <Text style={styles.text}>{t('That’s it for now!')}</Text>
                                    <Text>
                                        <Text style={styles.text}>{t('For the next ')}</Text>
                                        <Text style={[styles.text, { fontFamily: Fonts.BOLD }]}>{ t('21 days')}</Text>
                                        <Text style={styles.text}>{t(' you’ll have full, unrestricted access to ClueGarden.')}</Text>
                                    </Text>
                                    <Text style={styles.text}>{t('Be curious, have fun and trust the instinct that led you to this expedition...')}</Text>
                                    <Text style={styles.text}>{t('It will guide you to its goal!')}</Text>
                                </View>
                                <Button style={styles.continue} type="secondary" onPress={goHome}>
                                    <Text style={styles.btnText}>{t('Let’s begin')}</Text>
                                </Button>
                            </View>
                    )}
                    sliderWidth={DEVICE_WIDTH}
                    sliderHeight={DEVICE_HEIGHT}
                    itemWidth={DEVICE_WIDTH}
                    itemHeight={DEVICE_HEIGHT}
                    onSnapToItem={(index) => setActiveStep(index)}
                />
                { activeStep !== steps.length &&
                <Pagination
                    dotsLength={steps.length}
                    containerStyle={{position: "absolute", bottom: scale(68)}}
                    activeDotIndex={activeStep}
                    dotColor={Colors.WHITE}
                    dotStyle={{
                        width: 12,
                        height: 12,
                        borderRadius: 12
                    }}
                    carouselRef={carouselRef.current}
                    inactiveDotColor={"transparent"}
                    inactiveDotScale={1}
                    inactiveDotStyle={{ borderColor: Colors.WHITE, borderWidth: 1 }}
                    animatedDuration={0}
                    tappableDots
                />
                }
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    background: {
        height: '100%',
        width: '100%',
        justifyContent: 'flex-start',
        backgroundColor: '#598861',
    },
    self: {
        alignItems: 'center',
        flexDirection: 'column',
        flex: 1,
        paddingHorizontal: scale(20),
    },
    exitContainer: {
        position: 'absolute',
        top: scale(12),
        left: scale(8),
        zIndex: 999,
    },
    logoContainer: {
        marginTop: scale(60),
        marginBottom: scale(60),
        width: '75%',
        height: scale(80),
    },
    logo: {
        width: '100%',
        height: '100%'
    },
    content: {
        marginBottom: scale(20),
        marginHorizontal: scale(20)
    },
    text: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(20),
        textAlign: 'left',
        marginVertical: scale(12)
    },
    continue: {
        marginVertical: scale(40)
    },
    btnText: {
        color: Colors.DARK_GREEN_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(16)
    },
});

const mapStateToProps = state => ({
    activeUser: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });
export default connect(mapStateToProps, mapDispatchToProps)(Tutorial);
