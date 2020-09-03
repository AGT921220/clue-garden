import React from 'react';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { FontAwesome5 } from '@expo/vector-icons';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';

import background from '../assets/tutorial-background.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';
import useShare from '../hooks/useShare'
import welcomeLogo from '../assets/logo-and-name.png';

const NeedsPlan = ({ dispatch, level, navigation }) => {
  const nextScreen = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Home' }));
  }, [dispatch]);

  const share = useShare();

  return (
    <ImageBackground style={styles.background} source={background} resizeMode="cover">
      <SafeAreaView style={{flex: 1, alignItems: 'center'}}>
        <View View style={styles.exitContainer}>
          <Button type="flat" onPress={nextScreen}>
            <FontAwesome5
              name="times"
              size={32}
              color="#FFFFFF"
            />
          </Button>
        </View>

        <View style={styles.logoContainer}>
          <Image style={styles.logo} source={welcomeLogo} resizeMode="contain" />
        </View>
        <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
          <View style={styles.self}>
            <Text style={styles.text}>{t('You\'ve completed')}</Text>
            <Text style={styles.levelLabel}>{t(`level ${level}.`)}</Text>
            <Text style={styles.subtext}>{t('Please pick a plan in order to continue on your self-discovery adventure.')}</Text>
            <Button type="secondary" style={styles.button} onPress={nextScreen}>
              <Text style={styles.btnText}>{t('Continue')}</Text>
            </Button>
            <View style={styles.socialContainer}>
              <Button type="outline" style={[styles.button, styles.shareButton]} onPress={share}>
                <Text style={[styles.btnText, {color: 'white', fontSize: customScale(16)}]}>{t('Share with friends!')}</Text>
              </Button>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const { height } = Dimensions.get('window');
const adjustment = height < 700 ? 4 : 0
const customScale = (dim) => scale(dim - adjustment);

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
    backgroundColor: '#78b464',
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: customScale(20),
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: customScale(32),
    marginBottom: customScale(20),
  },
  logoContainer: {
    marginTop: scale(60),
    marginBottom: scale(16),
    width: '75%',
    height: scale(120),
  },
  logo: {
    width: '100%',
    height: '100%'
  },
  text: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: customScale(18),
  },
  levelLabel: {
    color: Colors.WHITE,
    fontSize: customScale(24),
    textAlign: 'center',
    fontFamily: Fonts.BOLD,
    position: 'relative',
  },
  subtext: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: customScale(16),
    textAlign: 'center',
    marginTop: customScale(24),
    marginBottom: customScale(48),
    marginHorizontal: customScale(60)
  },
  button: {
    marginBottom: customScale(40)
  },
  shareButton:  {
    borderColor: 'white',
    paddingVertical: customScale(6),
    paddingHorizontal: customScale(16),
  },
  btnText: {
    fontFamily: Fonts.REGULAR,
    fontSize: customScale(16),
    color: '#78b464',
  },
  socialText: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: customScale(18),
    marginBottom: customScale(20),
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  exitContainer: {
    position: 'absolute',
    top: scale(32),
    left: scale(8),
    zIndex: 999,
  },
});

const mapStateToProps = state => ({
  level: levelSelectors.selectCurrentLevel(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(NeedsPlan);
