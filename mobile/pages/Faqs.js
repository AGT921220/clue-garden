import React from 'react';
import { connect } from 'react-redux';
import { Image, ImageBackground, StyleSheet, Text, Linking, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { faqsSelectors, RoutingCreators } from '@clue-garden/core';

import SingleFaq from './faqs/SingleFaq';
import ContentContainer from '../components/ContentContainer';
import Accordion from '../components/Accordion';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

import separator from '../assets/line-arrow-brown.png';
import background from '../assets/line-background.png';


const pricingURL = 'https://cluegarden.com/#pricing';

const Faqs = ({ faqs, navigation, dispatch }) => {

    const didBlurSubscription = navigation.addListener(
        'willBlur',
        route => {
            if(route.action.routeName == 'Progress')
                dispatch(RoutingCreators.navigate({ route:'Progress'}));
        }
    );


    const processedFaqs = React.useMemo(() => {
        const newFaqs = [...faqs];
        const last = {...newFaqs.pop()};
        last.special = true;
        last.renderContent = (styles) => {
            const contents = last.answer.split('pricing page');
            return (
                <Text>
                    <Text style={styles}>{contents[0]}</Text>
                    <Text
                        style={[styles, {textDecorationLine: 'underline'}]}
                        onPress={async () => {
                            const supported = await Linking.canOpenURL(pricingURL);
                            if (supported) {
                                Linking.openURL(pricingURL);
                            }
                        }}
                    >
                        {t('pricing page')}
                    </Text>
                    <Text style={styles}>{contents[1]}</Text>
                </Text>
            );
        }
        newFaqs.push(last);
        return newFaqs;
    }, [faqs]);
    return (
        <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
            <ImageBackground style={styles.background} source={background} resizeMode="cover" >
                <TopBar />
                {/* <ContentContainer> */}
                <Accordion
                    HeaderComponent={<>
                        <Text style={styles.title}>{t('FAQs')}</Text>
                        <Image resizeMode="contain" style={styles.separator} source={separator} />
                    </>}

                    data={processedFaqs}
                    renderItem={SingleFaq}
                />
                {/* </ContentContainer> */}
            </ImageBackground>
        </LinearGradient>
    );
}

const DEVICE_WIDTH = Dimensions.get('window').width;


const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    accordion: {
        width: '90%',
        marginHorizontal: '5%',
    },
    separator: {
        width: '70%',
        height: scale(25),
        marginBottom: scale(15),
        marginHorizontal: scale(50),
    },
    title: {
        color: Colors.TITLES,
        fontFamily: Fonts.BOLD,
        fontSize: scale(24),
        marginVertical: scale(4),
        flex: 1,
        textAlign: 'center',
    },
});

const mapStateToProps = state => ({
    faqs: faqsSelectors.selectFaqs(state),
});

export default connect(mapStateToProps)(Faqs);
