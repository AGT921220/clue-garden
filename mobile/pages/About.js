import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const About = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ContentContainer>
        <ScrollView contentContainerStyle={styles.self}>
          <Text style={styles.title}>{t('About us')}</Text>

          <Text style={styles.paragraph}>{t('Welcome to ClueGarden!')}</Text>
          <Text style={styles.paragraph}>{t('ClueGarden is a mobile app that helps you find clues for your self-discovery adventure.')}</Text>
          <Text style={styles.paragraph}>{t('We curate the wisdom of the ages to help you navigate life in these modern times. We use an unbiased approach and search for coinciding puzzle pieces from science, spirituality, and society.')}</Text>
          <Text style={styles.paragraph}>{t('Choose a topic that inspires you, look at life through the eyes of great thinkers, and accept the challenge!')}</Text>
          <Text style={styles.paragraph}>{t('Enjoy! :)')}</Text>
        </ScrollView>
      </ContentContainer>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  title: {
    alignSelf: 'center',
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.EXTRA_BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginTop: scale(8),
  },
  paragraph: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginHorizontal: scale(16),
    marginVertical: scale(8),
  },
});

export default About;
