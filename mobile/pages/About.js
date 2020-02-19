import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const About = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ScrollView contentContainerStyle={styles.self}>
        <Text style={styles.welcome}>{t('about us')}</Text>

        <Text style={styles.paragraph}>{t('Life can sometimes feel overwhelming, frightening or even empty. Those moments remind us that, somewhere deep inside, unanswered questions remain.')}</Text>
        <Text style={styles.paragraph}>{t('When the excitement of a new car wears off, the rush of a love affair fades and the high of a fun night out vanishes, we remember that there has got to be more to life. The places we usually look for happiness don’t seem to hold true answers.')}</Text>
        <Text style={styles.paragraph}>{t('So we decide to look elsewhere. We know that a key part of life yet to be explored is within - the turmoil of our inner self. We‘ve exhausted all other possibilities, but we hesitate to search there, because we’re unsure what to expect. We suspect that, underneath the turmoil, beyond our busy thoughts and emotional wounds, a treasure awaits. After all, many voices in human history have spoken and written about it: philosophers, poets, travelers, prophets, artists, scientists, intellectuals... but why is it so hard to find?')}</Text>
        <Text style={styles.paragraph}>{t('When you try to cross a jungle without a map, it’s hard. The maps to cross the turmoil of our inner jungle exist, but we live in rational times, so we feel uncomfortable relying on ancient wisdom and stories alone. We don’t trust anything unproven, but modern science still has a few more discoveries to do before it can explain it all by itself.')}</Text>
        <Text style={styles.paragraph}>{t('At ClueGarden, we unite all the sources to make them complement each other. We look at coinciding answers coming from every aspect of life, across time periods, cultures, and backgrounds, and we do so in an unbiased manner. We collect puzzle pieces and connect dots. We organize clues for your self-discovery adventure, and we help you cross your inner turmoil through everyday challenges and conquerable achievements.')}</Text>
        <Text style={styles.paragraph}>{t('While the answers at the end of the quest are different for everyone, the process of how to find them is the same. We organize the daily challenges into seven topics: Wisdom, Love, Nature, Wonder, Purity, Hope and Focus. You are free to select the order, and each challenge allows you to dig deeper into its meaning. Most importantly, you don’t need to choose one source or belief system to find answers.')}</Text>
        <Text style={[styles.paragraph, { marginBottom: scale(32) }]}>{t('Each step in this adventure of self-discovery will reveal something new. ClueGarden focuses on insightful yet digestible exercises. Each challenge will have a sense of trivia-like learning that can be applied right back to everyday life. So, be brave, be curious and trust the instinct that led you to the beginning of this expedition. It will also guide you to its goal.')}</Text>
      </ScrollView>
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
  welcome: {
    alignSelf: 'center',
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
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
