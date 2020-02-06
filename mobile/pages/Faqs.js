import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import SingleFaq from './faqs/SingleFaq';
import Accordion from '../components/Accordion';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';


const data = new Array(6).fill({
  title: 'Lorem ipsum dolor sit amet?',
  content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.'
});

const Faqs = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <Accordion
        HeaderComponent={<Text style={styles.welcome}>{t('FAQ')}</Text>}
        data={data}
        renderItem={SingleFaq}
      />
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
  welcome: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginVertical: scale(24),
    flex: 1,
    textAlign: 'center',
  },
});

export default Faqs;
