import React from 'react';
import Constants from 'expo-constants';
import { connect } from 'react-redux';
import { StyleSheet, View, TouchableOpacity, Text, Dimensions, Image, SafeAreaView, ScrollView } from 'react-native';
import { scale } from 'react-native-size-matters';
import { AuthCreators, RoutingCreators, challengesSelectors } from '@clue-garden/core';
import { DrawerActions } from 'react-navigation-drawer';
import { LinearGradient } from 'expo-linear-gradient';

import Button from '../components/Button';
import { translate as t } from '../intl';
import { Colors, Dimen, Fonts } from '../constants';

import exitIcon from '../assets/icons/drawer/times.png';
import aboutIcon from '../assets/icons/drawer/about-icon.png';
import progressIcon from '../assets/icons/drawer/progress-icon.png';
import journalIcon from '../assets/icons/drawer/journal-icon.png';
import faqsIcon from '../assets/icons/drawer/faqs-icon.png';
import tutorialIcon from '../assets/icons/drawer/tutorial-icon.png';
import contactIcon from '../assets/icons/drawer/contact-icon.png';
import logoutIcon from '../assets/icons/drawer/logout-icon.png';
import appLogoH from '../assets/app_logo_h.png';

const Drawer = ({ navigation, dispatch, activeChallenge }) => {
  const closeDrawer = React.useCallback(() => {
    navigation.dispatch(DrawerActions.closeDrawer());
  }, [navigation]);

  const navigateTo = React.useCallback(route => () => {
    closeDrawer();
    dispatch(RoutingCreators.navigate({ route }));
  }, [closeDrawer, dispatch]);

  const logout = React.useCallback(() => {
    dispatch(AuthCreators.requestLogout());
  }, [dispatch]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <LinearGradient style={styles.content}  colors={[Colors.WHITE, Colors.BG_BEIGE]}>
          <SafeAreaView>
            <ScrollView style={styles.scroll}>
              <Button type="flat" style={{ width: scale(32), marginTop: scale(34) }} onPress={closeDrawer}>
                <Image resizeMode="contain" style={styles.exit} source={exitIcon} />
              </Button>
              <TouchableOpacity style={styles.appLogoContainer} onPress={navigateTo('Home')}>
                <Image
                  style={styles.appLogo}
                  source={appLogoH}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <View style={styles.links}>
                <TouchableOpacity style={styles.item} onPress={navigateTo('About')}>
                  <Image resizeMode="contain" style={styles.icon} source={aboutIcon} />
                  <Text style={styles.text}>{t('About')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={navigateTo('Progress')}>
                  <Image resizeMode="contain" style={styles.icon} source={progressIcon} />
                  <Text style={styles.text}>{t('My progress')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={navigateTo('Journal')}>
                  <Image resizeMode="contain" style={styles.icon} source={journalIcon} />
                  <Text style={styles.text}>{t('My journal')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={navigateTo('Faqs')}>
                  <Image resizeMode="contain" style={styles.icon} source={faqsIcon} />
                  <Text style={styles.text}>{t('FAQs')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={navigateTo('Tutorial')}>
                  <Image resizeMode="contain" style={styles.icon} source={tutorialIcon} />
                  <Text style={styles.text}>{t('Tutorial')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={navigateTo('Contact')}>
                  <Image resizeMode="contain" style={styles.icon} source={contactIcon} />
                  <Text style={styles.text}>{t('Contact')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </SafeAreaView>

          <View style={styles.pages}>
            <TouchableOpacity onPress={navigateTo('Terms')}>
              <Text style={styles.pagesLink}>Terms & Conditions</Text>
            </TouchableOpacity>
            <Text style={styles.separator}>|</Text>
            <TouchableOpacity onPress={navigateTo('Privacy')}>
              <Text style={styles.pagesLink}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bottom}>
            <LinearGradient
              colors={[Colors.BTN_PRIMARY, Colors.LIGHT_GREEN_TEXT]}
              start={[0, 1]}
              end={[1, 0]}
              style={styles.bottomGradient}
            >
              <Text style={styles.build}>{`Build: ${Constants.nativeBuildVersion}`}</Text>
              <TouchableOpacity style={styles.logoutContainer} onPress={logout}>
                <Image resizeMode="contain" style={styles.icon} source={logoutIcon} />
                <Text style={[styles.text, styles.logout]}>{t('Log out')}</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
}

const DEVICE_HEIGHT = Dimensions.get('window').height;
const DEVICE_WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
  wrapper: {
    height: DEVICE_HEIGHT,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  container: {
    height: DEVICE_HEIGHT / 2,
    width: '100%',
    overflow: 'hidden',
    borderTopRightRadius: DEVICE_HEIGHT / 4,
    borderBottomRightRadius: DEVICE_HEIGHT / 4,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    transform: [{ scaleY: 4 }],
  },
  content: {
    height: DEVICE_HEIGHT,
    paddingTop: scale(10),
    paddingLeft: scale(20),
    transform: [{ scaleY: 0.25 }],
  },
  appLogoContainer: {
    marginLeft: scale(25),
    width: '60%',
    height: scale(64),
    padding: 0
  },
  appLogo: {
    height: scale(64),
    width: '100%',
  },
  scroll: {
    marginBottom: scale(100)
  },
  exit: {
    width: scale(16),
    height: scale(16),
  },
  pages: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    position: 'absolute',
    paddingLeft: scale(25),
    bottom: scale(110),
  },
  separator: {
    marginHorizontal: scale(4),
    fontFamily: Fonts.BOLD,
    color: Colors.PRIMARY_TEXT,
  },
  pagesLink: {
    fontSize: Dimen.FONT_SIZE_SMALL,
    color: Colors.PRIMARY_TEXT,
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingLeft: scale(25),
    paddingTop: scale(20),
  },
  item: {
    paddingBottom: scale(30),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: scale(20),
    height: scale(20),
    marginRight: scale(16),
  },
  text: {
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    fontFamily: Fonts.REGULAR,
    color: Colors.PRIMARY_TEXT,
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    width: DEVICE_WIDTH,
    borderTopLeftRadius: DEVICE_WIDTH,
    borderTopRightRadius: DEVICE_WIDTH,
    transform: [{ scaleX: 2 }],
    height: scale(100),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  bottomGradient: {
    width: DEVICE_WIDTH,
    height: scale(100),
  },
  build: {
    transform: [{ scaleX: 0.5 }],
    color: Colors.WHITE,
    marginTop: 4,
    fontSize: 12,
    marginBottom: -16,
    marginLeft: DEVICE_WIDTH / 4
  },
  logoutContainer: {
    position: 'relative',
    transform: [{ scaleX: 0.5 }],
    height: scale(100),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: scale(45),
  },
  logout: {
    color: Colors.WHITE,
  }
});

const mapStateToProps = state => ({
  activeChallenge: challengesSelectors.selectActiveChallenge(state),
});

export default connect(mapStateToProps, dispatch => ({ dispatch }))(Drawer);
