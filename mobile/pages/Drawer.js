import React from 'react';
import { connect } from 'react-redux';
import { StyleSheet, View, TouchableOpacity, Text, Dimensions } from 'react-native';
import { scale } from 'react-native-size-matters';
import { AuthCreators, RoutingCreators } from '@clue-garden/core';
import { DrawerActions } from 'react-navigation-drawer'

import { translate as t } from '../intl';
import { Colors, Dimen } from '../constants';
import Icon from '../components/Icon';

const Drawer = ({ navigation, dispatch }) => {
  const closeDrawer = React.useCallback(() => {
    navigation.dispatch(DrawerActions.closeDrawer());
  })

  const navigateTo = React.useCallback(route => () => {
    closeDrawer();
    dispatch(RoutingCreators.navigate({ route }));
  });

  const logout = React.useCallback(() => {
    dispatch(AuthCreators.requestLogout());
  }, [dispatch]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <TouchableOpacity style={{ width: scale(32) }} onPress={closeDrawer}>
          <Icon
            name="times"
            size={scale(32)}
            color={Colors.BTN_PRIMARY}
          />
        </TouchableOpacity>
        <View style={styles.links}>
          <TouchableOpacity style={styles.item} onPress={navigateTo('About')}><Text style={styles.text}>{t('about')}</Text></TouchableOpacity>
          <TouchableOpacity style={styles.item} onPress={navigateTo('Home')}><Text style={styles.text}>{t('challenges')}</Text></TouchableOpacity>
          <TouchableOpacity style={styles.item} onPress={navigateTo('Progress')}><Text style={styles.text}>{t('my progress')}</Text></TouchableOpacity>
          <TouchableOpacity style={styles.item} onPress={navigateTo('Faqs')}><Text style={styles.text}>{t('faqs')}</Text></TouchableOpacity>
          <TouchableOpacity style={styles.item} onPress={navigateTo('Settings')}><Text style={styles.text}>{t('contact')}</Text></TouchableOpacity>
        </View>
        <View style={styles.bottom}>
          <TouchableOpacity style={styles.logoutContainer} onPress={logout}>
            <Text style={[styles.text, styles.logout]}>{t('log out')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const DEVICE_HEIGHT = Dimensions.get('window').height;
const DEVICE_WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    overflow: 'hidden',
    borderTopRightRadius: DEVICE_HEIGHT,
    borderBottomRightRadius: DEVICE_HEIGHT,
    transform: [{ scaleY: 1.8 }],
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  container: {
    transform: [{ scaleY: 0.55555 }],
    height: DEVICE_HEIGHT,
    backgroundColor: Colors.BG_BEIGE,
    paddingTop: scale(40),
    paddingLeft: scale(20),
    position: 'relative',
  },
  links: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingLeft: scale(25),
    paddingTop: scale(50),
  },
  item: {
    paddingBottom: scale(30),
  },
  text: {
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    width: (DEVICE_WIDTH - scale(100)),
    borderTopLeftRadius: (DEVICE_WIDTH - scale(100)),
    borderTopRightRadius: (DEVICE_WIDTH - scale(100)),
    transform: [{ scaleX: 2 }],
    backgroundColor: 'green',
    height: scale(100),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  logoutContainer: {
    transform: [{ scaleX: 0.5 }],
    height: scale(100),
    width: (DEVICE_WIDTH - scale(100)),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: scale(45),
  },
  logout: {
    color: Colors.WHITE,
  }
});

export default connect(null, dispatch => ({ dispatch }))(Drawer);
