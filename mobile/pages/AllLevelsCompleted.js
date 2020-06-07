import React from 'react';
import { Image, ImageBackground, Text, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { scale } from 'react-native-size-matters';
import { levelSelectors, RoutingCreators, ProgressCreators } from '@clue-garden/core';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import background from '../assets/all-completed-bg.png';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import DecisionModal from '../components/DecisionModal';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

import trophy from '../assets/trophy.png';
const image_source = 'https://firebasestorage.googleapis.com/v0/b/clue-garden.appspot.com/o/fb-share-01.jpg?alt=media&token=c3338073-ed0e-4861-a7a2-e2cade0c2c9b';

const AllLevelsCompleted = ({ dispatch }) => {
  const [openStartOverModal, setOpenStartOverModal] = React.useState(false);

  const goToJournal = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'Journal' }));
  }, [dispatch]);

  const askForStartOver = React.useCallback(() => {
    setOpenStartOverModal(true);
  }, [])

  const startOver = React.useCallback(() => {
    setOpenStartOverModal(false);
    dispatch(ProgressCreators.startOver());
    dispatch(RoutingCreators.navigate({ route: 'Home' }));
  }, [])

  const share = React.useCallback(() => {
    FileSystem.downloadAsync(
      image_source,
      FileSystem.documentDirectory  + 'cluegarden.jpeg'
    )
      .then(({ uri }) => {
          console.log('Finished downloading to ', uri);

          Sharing.shareAsync(uri, { dialogTitle: 're loco'});
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  return (
    <>
      <ImageBackground style={styles.background} source={background} resizeMode="cover">
        <SafeAreaView style={{flex: 1}}>
          <TopBar invertColors onlyLogo />
          <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
            <View style={styles.self}>
              <Text style={styles.title}>{t('Congratulations!')}</Text>
              <Text style={styles.text}>{t('All levels completed')}</Text>
              <View style={styles.trophyContainer}>
                <Image style={styles.trophy} source={trophy} resizeMode="contain" />
              </View>
              <View style={styles.bottomTextContainer}>
                <Text style={[styles.bottomText, { fontFamily: Fonts.BOLD }]}>{t('You have done an incredible job!')}</Text>
                <Text style={styles.bottomText}>{t('Now make sure you keep those positive changes in your life.')}</Text>
                <Text style={styles.bottomText}>{t('Keep up your practices!')}</Text>
              </View>
              <View style={styles.buttons}>
                <Button type="secondary" style={styles.button} onPress={goToJournal}>
                  <Text style={styles.btnText}>{t('View Journal')}</Text>
                </Button>
                <Button type="secondary" style={styles.button} onPress={askForStartOver}>
                  <Text style={styles.btnText}>{t('Start over')}</Text>
                </Button>
              </View>
              <View style={styles.socialContainer}>
                <Button type="outline" style={[styles.button, styles.shareButton]} onPress={share}>
                  <Text style={[styles.btnText, {color: 'white'}]}>{t('Share with friends!')}</Text>
                </Button>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
      <DecisionModal
        open={openStartOverModal}
        title={t('Please note,')}
        subtitle={t('Your level will be reset back to 1 and the adventure will begin again.')}
        okLabel={t('Reset')}
        onAccept={startOver}
        cancelLabel={t('No, I\'ll do it later')}
        onCancel={() => setOpenStartOverModal(false)}
      />
    </>
  );
}

const { height } = Dimensions.get('window');
const adjustment = height < 700 ? 0.95 : 1
const customScale = (dim) => scale(dim * adjustment);

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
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
    marginBottom: customScale(8),
  },
  text: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: customScale(Dimen.FONT_SIZE_DEFAULT),
    marginBottom: customScale(20),
  },
  trophyContainer: {
    width: customScale(130),
    height: customScale(130),
    marginBottom: customScale(30),
  },
  trophy: {
    width: '100%',
    height: '100%',
  },
  bottomTextContainer: {
    width: '75%',
    marginBottom: customScale(16),
  },
  bottomText: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: customScale(16),
    marginBottom: customScale(8),
    textAlign: 'center'
  },
  buttons: {
    flexDirection: 'row',
    width: '85%',
    justifyContent: 'space-between',
  },
  button: {
    marginBottom: customScale(40),
    paddingVertical: customScale(6),
    paddingHorizontal: customScale(2),
    minWidth: '40%'
  },
  shareButton:  {
    borderColor: 'white',
    paddingHorizontal: customScale(16),
  },
  btnText: {
    fontFamily: Fonts.BOLD,
    fontSize: customScale(16),
    color: '#5d92bd',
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
});

const mapStateToProps = state => ({
  level: levelSelectors.selectCurrentLevel(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(AllLevelsCompleted);
