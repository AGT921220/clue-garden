import React from 'react';
import { Text, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const Privacy = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ScrollView contentContainerStyle={styles.self}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{t('Privacy Policy')}</Text>
        </View>

        <Text style={styles.subtitle}>{t('Our Commitment To Your Privacy')}</Text>
        <Text style={styles.paragraph}>{t('We take your privacy seriously, and we are committed to protecting your personal data. This notice explains our privacy practices and how you can expect data to be collected and used.')}</Text>

        <Text style={styles.subtitle}>{t('Our Privacy Principles')}</Text>
        <Text style={styles.paragraph}>{t('We don\'t use your data to show you ads, and we only store the data that we need to make ClueGarden function as a secure and feature-rich application.')}</Text>

        <Text style={styles.subtitle}>{t('Information We Collect')}</Text>
        <Text style={styles.paragraph}>{t('When you register for a ClueGarden account, we only ask for your name, email, and birthdate. We do that to make sure that users who use ClueGarden are real people.')}</Text>
        <Text style={styles.paragraph}>{t('You have the option to provide more information, if you want, such as your main interest in using ClueGarden. We use that information to tailor your ClueGarden experience to your personal goal.')}</Text>
        <Text style={styles.paragraph}>{t('If you log into ClueGarden using your Facebook account, Facebook may send us some information about you. That information helps us identify you correctly.')}</Text>
        <Text style={styles.paragraph}>{t('In order to keep improving ClueGarden, we collect analytics data that measures traffic and usage trends. This data is completely anonymous.')}</Text>

        <Text style={styles.subtitle}>{t('How We Use The Information')}</Text>
        <Text style={styles.paragraph}>{t('We will use your name and email only to contact you directly about ClueGarden. We do not share any personal information with advertisers or outside parties, except for the purpose of payment when you order a subscription.')}</Text>

        <Text style={styles.subtitle}>{t('Commitment To Data Security')}</Text>
        <Text style={styles.paragraph}>{t('We secure your information with both physical and electronic protections, and we maintain strict procedures to safeguard the information collected.')}</Text>

        <Text style={styles.subtitle}>{t('How To Contact Us')}</Text>
        <Text style={styles.paragraph}>{t('If you have any questions or concerns regarding our privacy policy, please contact us.')}</Text>

        <Text style={styles.subtitle}>{t('Thank you. And now, enjoy ClueGarden!')}</Text>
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
    paddingBottom: scale(100),
    paddingHorizontal: scale(20),
  },
  titleContainer: {
    paddingBottom: scale(8),
    borderBottomWidth: 1,
    width: '100%',
    borderBottomColor: Colors.SEPARATOR,
    marginBottom: scale(12),
  },
  title: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
    alignSelf: 'center',
  },
  subtitle: {
    color: Colors.DARK_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: scale(16),
    marginVertical: scale(8),
    marginBottom: scale(6),
  },
  paragraph: {
    color: Colors.DARK_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
    marginVertical: scale(8),
  },
});

export default Privacy;
