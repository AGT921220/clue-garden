import React from 'react';
import { connect } from 'react-redux';
import { Image, ImageBackground, Text, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import { RoutingCreators } from '@clue-garden/core';

import separator from '../assets/line-arrow-brown.png';
import background from '../assets/line-background.png';
import logo from '../assets/login-logo.png';


const About = ({ faqs, navigation, dispatch }) => {

    const didBlurSubscription = navigation.addListener(
        'willBlur',
        route => {
            if(route.action.routeName == 'Progress')
                dispatch(RoutingCreators.navigate({ route: 'Progress'}));
        }
    );  return (
        <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
            <ImageBackground style={styles.background} source={background} resizeMode="cover" >
                <TopBar />
                <ContentContainer>
                    <ScrollView contentContainerStyle={styles.self}>
                        <View style={styles.titleContainer}>
                            <Image resizeMode="contain" style={styles.logo} source={logo} />
                        </View>

                        <Image resizeMode="contain" style={styles.separator} source={separator} />
                        <Text>
                            <Text style={[styles.paragraph, { fontFamily: Fonts.BOLD }]}>{ t('ClueGarden')}</Text>
                            <Text style={styles.paragraph}>{t(' is a mobile app that helps you find clues for your self-discovery adventure')}
                            </Text>
                        </Text>
                        <Text style={styles.paragraph}>{t('We curate the wisdom of the ages to help you navigate life in these modern times. We use an unbiased approach and search for coinciding puzzle pieces from science, spirituality, and society.')}</Text>
                        <Text style={styles.paragraph}>{t('Choose a topic that inspires you, look at life through the eyes of great thinkers, and accept the challenge!')}</Text>
                        <Text style={[styles.paragraph, { fontFamily: Fonts.BOLD }]}>{t('Enjoy! :)')}</Text>
                    </ScrollView>
                </ContentContainer>
            </ImageBackground>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    imageBackground: {
        height: '100%',
        width: '100%',
    },
    self: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        paddingHorizontal: scale(15),
        marginHorizontal: scale(30),

    },
    titleContainer: {
        paddingBottom: scale(8),
        width: '100%',
        marginBottom: scale(12),
    },
    separator: {
        width: '90%',
        height: scale(25),
        marginBottom: scale(15),
        marginHorizontal: scale(40),
        alignSelf: 'center',
    },
    logo: {
        alignSelf: 'center',
        height: scale(64),
        width: scale(64),
        marginTop: scale(10)
    },
    paragraph: {
        color: Colors.DARK_TEXT,
        fontFamily: Fonts.REGULAR,
        fontSize: scale(14),
        marginVertical: scale(8),
    },
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapDispatchToProps)(About);
//export default About;
