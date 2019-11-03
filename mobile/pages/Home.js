import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text } from 'react-native';

import Roulette from './home/Roulette';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import { scale } from 'react-native-size-matters';

const Home = () => {
  return (
    <>
      <TopBar />
      <SafeAreaView style={styles.self}>
        <Text style={styles.welcome}>{t('choose a challenge')}</Text>
        <Roulette
          width={Dimensions.get('screen').width - 30}
          items={[1,2,3,4,5,6,7]}
          onPress={item => alert(`Tapped item number ${item}`)}
        />
      </SafeAreaView>
    </>
  );
}
 
const styles = StyleSheet.create({
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  welcome: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: scale(32)
  }
});

export default Home;
