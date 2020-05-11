import React from 'react';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { levelSelectors, RoutingCreators } from '@clue-garden/core';

import background from '../assets/feedback-background.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

import facebook from '../assets/icons/facebook.png';
import twitter from '../assets/icons/twitter.png';
import linkedin from '../assets/icons/linkedin.png';

const LevelCompleted = ({ dispatch, level, navigation }) => {
  const noMoreLevels = navigation.getParam('noMoreLevels', false);

  const goToProgress = React.useCallback(() => {
    if (noMoreLevels) {
      dispatch(RoutingCreators.navigate({ route: 'AllLevelsCompleted' }));
    } else {
      dispatch(RoutingCreators.navigate({ route: 'Progress' }));
    }
  }, [dispatch]);

  return (
    <ImageBackground style={styles.background} source={background} resizeMode="cover">
      <SafeAreaView style={{flex: 1}}>
        <TopBar invertColors onlyLogo />
        <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
          <View style={styles.self}>
            <Text style={styles.title}>{t('Congratulations!')}</Text>
            <Text style={styles.text}>{t('You have completed')}</Text>
            <View style={styles.levelContainer}>
              <Text style={styles.levelLabel}>{t('level')}</Text>
              <Text style={styles.levelNumber}>{level - (noMoreLevels ? 0 : 1)}</Text>
            </View>
            <Button type="secondary" style={styles.button} onPress={goToProgress}>
              <Text style={styles.btnText}>{t('Continue')}</Text>
            </Button>
            <Text style={styles.socialText}>{t('Share the good news:')}</Text>
            <View style={styles.socialContainer}>
              <Image style={styles.socialLogo} source={facebook} resizeMode="contain" />
              <Image style={styles.socialLogo} source={twitter} resizeMode="contain" />
              <Image style={styles.socialLogo} source={linkedin} resizeMode="contain" />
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
  text: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: customScale(Dimen.FONT_SIZE_DEFAULT),
    marginBottom: customScale(20),
  },
  levelContainer: {
    borderWidth: 3,
    borderColor: Colors.WHITE,
    paddingHorizontal: customScale(20),
    paddingTop: customScale(6),
    paddingBottom: customScale(20),
    borderRadius: customScale(24),
    marginBottom: customScale(40),
  },
  levelLabel: {
    color: Colors.WHITE,
    fontSize: customScale(36),
    textAlign: 'center',
    fontFamily: Fonts.BOLD,
    position: 'relative',
    top: customScale(14),
  },
  levelNumber: {
    color: Colors.WHITE,
    fontSize: customScale(80),
    textAlign: 'center',
    fontFamily: Fonts.EXTRA_BOLD,
  },
  button: {
    marginBottom: customScale(40)
  },
  btnText: {
    fontFamily: Fonts.REGULAR,
    fontSize: customScale(Dimen.FONT_SIZE_DEFAULT),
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
    width: customScale(120),
    justifyContent: 'space-between',
  },
  socialLogo: {
    height: customScale(32),
    width: customScale(32),
  }
});

const mapStateToProps = state => ({
  level: levelSelectors.selectCurrentLevel(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(LevelCompleted);
