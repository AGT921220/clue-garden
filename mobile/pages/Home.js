import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text } from 'react-native';

import Roulette from './home/Roulette';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';

const Home = () => {
  return (
    <SafeAreaView style={styles.self}>
      <Text style={styles.welcome}>{t('choose a challenge')}</Text>
      <Roulette
        width={Dimensions.get('screen').width - 30}
        items={[1,2,3,4,5,6,7]}
        onPress={item => alert(`Tapped item number ${item}`)}
      />
    </SafeAreaView>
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
    fontSize: 24,
    marginBottom: 32
  }
});

export default Home;
