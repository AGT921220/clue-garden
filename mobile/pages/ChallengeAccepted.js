import React from 'react';
import { Text, SafeAreaView, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import Button from '../components/Button';
import ProgressIcon from '../components/ProgressIcon';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';

const ChallengeAccepted = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.BG_BLUE, Colors.BG_LIGHT_BLUE]}>
      <SafeAreaView style={styles.self}>
        <View style={styles.info}>
          <Text style={styles.title}>{t('wisdom')}</Text>
          <Text style={styles.description}>{t('drive without listening to music, the radio or being on the phone')}</Text>
          
          <View style={styles.row}>
            <Text style={styles.tipPrompt}>{t('tip')}:</Text>
            <Text style={styles.tip}>{t('try turning off your phone')}</Text>
          </View>
        </View>

        <Button type="secondary" onPress={() => console.log('done')}>
          <Text style={styles.btnText}>{t('i\'ve completed this challenge')}</Text>
        </Button>

        <ProgressIcon
          color={Colors.BTN_PRIMARY}
          height={scale(76)}
          strokeWidth={1}
          width={scale(76)}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: scale(64),
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(36),
    marginBottom: scale(16),
  },
  description: {
    color: Colors.WHITE,
    fontFamily: Fonts.LIGHT,
    fontSize: scale(36),
    marginHorizontal: scale(36),
    marginBottom: scale(32),
    textAlign: 'center',
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'baseline',
  },
  tipPrompt: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(18),
    marginRight: scale(4),
  },
  tip: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(18),
  },
  btnText: {
    color: Colors.TEXT_BLUE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(18),
  },
});

export default ChallengeAccepted;
