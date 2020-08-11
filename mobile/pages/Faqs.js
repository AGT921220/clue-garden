import React from 'react';
import { connect } from 'react-redux';
import { StyleSheet, Text, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { faqsSelectors } from '@clue-garden/core';

import SingleFaq from './faqs/SingleFaq';
import ContentContainer from '../components/ContentContainer';
import Accordion from '../components/Accordion';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const pricingURL = 'https://cluegarden.com/#pricing';

const Faqs = ({ faqs }) => {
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
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ContentContainer>
        <Accordion
          HeaderComponent={<Text style={styles.title}>{t('FAQs')}</Text>}
          data={processedFaqs}
          renderItem={SingleFaq}
        />
      </ContentContainer>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  accordion: {
    width: '90%',
    marginHorizontal: '5%',
  },
  title: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
    marginVertical: scale(8),
    flex: 1,
    textAlign: 'center',
  },
});

const mapStateToProps = state => ({
  faqs: faqsSelectors.selectFaqs(state),
});

export default connect(mapStateToProps)(Faqs);
