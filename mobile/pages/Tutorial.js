import React from 'react'
import { connect } from 'react-redux';
import { Image, ImageBackground, Text, SafeAreaView, View, StyleSheet } from 'react-native';
import { RoutingCreators, AuthCreators, authSelectors } from '@clue-garden/core';
import { FontAwesome5 } from '@expo/vector-icons';
import { scale } from 'react-native-size-matters';

import background from '../assets/tutorial-background.png';
import welcomeLogo from '../assets/welcome-tutorial-logo.png';
import Button from '../components/Button';
import { translate as t } from '../intl';
import { Colors, Fonts } from '../constants';

const Tutorial = ({ dispatch, activeUser }) => {
  const goBack = React.useCallback(() => {
    if (!activeUser.completedTutorial) {
      dispatch(AuthCreators.completeTutorial());
      dispatch(RoutingCreators.navigate({ route: 'WelcomeLevel' }));
    } else {
      dispatch(RoutingCreators.goBack());
    }
  }, [dispatch]);

  const goToCarousel = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'TutorialCarousel' }));
  }, [dispatch]);

  return (
    <ImageBackground style={styles.background} source={background} resizeMode="cover">
      <SafeAreaView style={{flex: 1}} >
        <View style={styles.self}>
          <View View style={styles.exitContainer}>
            <Button type="flat" onPress={goBack}>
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
          <View style={styles.content}>
            <Text style={styles.text}>{t('Here you’ll find clues for your self-discovery adventure.')}</Text>
            <Text style={styles.text}>{t('We curate the wisdom of the ages to help you navigate life in these modern times.')}</Text>
            <Text style={styles.text}>{t('Use the app every day, take it one challenge at a time, and have fun!')}</Text>
          </View>
          <Button style={styles.continue} type="secondary" onPress={goToCarousel}>
            <Text style={styles.btnText}>{t('Show me how')}</Text>
          </Button>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
    justifyContent: 'flex-start',
    backgroundColor: '#598861',
  },
  self: {
    alignItems: 'center',
    flexDirection: 'column',
    flex: 1,
    paddingHorizontal: scale(20),
  },
  exitContainer: {
    position: 'absolute',
    top: scale(12),
    left: scale(8),
    zIndex: 999,
  },
  logoContainer: {
    marginTop: scale(60),
    marginBottom: scale(24),
    width: '75%',
    height: scale(120),
  },
  logo: {
    width: '100%',
    height: '100%'
  },
  content: {
    marginBottom: scale(20),
  },
  text: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    marginBottom: scale(12),
    fontSize: scale(18),
    textAlign: 'center'
  },
  btnText: {
    color: Colors.DARK_GREEN_TWO_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16)
  },
});

const mapStateToProps = state => ({
  activeUser: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });
export default connect(mapStateToProps, mapDispatchToProps)(Tutorial);
