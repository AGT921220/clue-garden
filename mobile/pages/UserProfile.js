import React from 'react';
import { Text, ScrollView, StyleSheet, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { progressSelectors, authSelectors, levelSelectors, settingsSelectors, SettingsCreators, RoutingCreators, AuthCreators } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import Button from '../components/Button';
import { Colors, Fonts, Dimen } from '../constants';
import { translate as t } from '../intl';
import chevronRight from '../assets/icons/chevron-right.png';
import ReminderSettings from '../components/ReminderSettings';

const UserProfile = ({ completedChallenges, levelsCompleted, settings, user = {}, dispatch }) => {
  const updateSetting = React.useCallback(key => value => {
    dispatch(SettingsCreators.requestUpdateSettings({ [key]: value }));
  }, [dispatch]);

  const goToEditProfile = React.useCallback(() => {
    dispatch(RoutingCreators.navigate({ route: 'EditProfile' }));
  }, [dispatch]);

  const logout = React.useCallback(() => {
    dispatch(AuthCreators.requestLogout());
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar hideLogo hideUserIcon />
      <ScrollView contentContainerStyle={styles.self}>
        <Text style={styles.displayName}>{user.displayName && user.displayName.replace('/', ' ')}</Text>
        <Text style={styles.email}>{user.email}</Text>

        <View style={styles.box}>
          <View style={styles.boxCol}>
            <Text style={styles.boxColMainContent}>{completedChallenges}</Text>
            <Text style={styles.boxColSecondaryContent}>{t('challenges completed')}</Text>
          </View>
          <View style={styles.separator}></View>
          <View style={styles.boxCol}>
            <Text style={styles.boxColMainContent}>{levelsCompleted}</Text>
            <Text style={styles.boxColSecondaryContent}>{t('levels completed')}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.optionRow} onPress={goToEditProfile}>
          <Text style={styles.optionText}>{t('Edit profile')}</Text>
          <Image style={styles.chevron} resizeMode="contain" source={chevronRight}></Image>
        </TouchableOpacity>

        <View style={styles.divisor}>
          <View style={styles.divisorLine}></View>
          <Text style={styles.divisorText}>{t('Reminder settings')}</Text>
          <View style={styles.divisorLine}></View>
        </View>

        <ReminderSettings
          style={{ marginHorizontal: scale(32) }}
          settings={settings}
          updateSetting={updateSetting}
        />

        <Button type="primary" style={styles.btn} onPress={logout}>
          <Text style={styles.btnText}>{t('Log out')}</Text>
        </Button>
      </ScrollView>
    </LinearGradient>
  );
};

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
    minHeight: Dimensions.get('window').height
  },
  displayName: {
    color: Colors.BTN_PRIMARY,
    fontFamily: Fonts.BOLD,
    fontSize: scale(36),
    marginTop: scale(8),
  },
  email: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  box: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'stretch',
    backgroundColor: Colors.LIGHT_GREEN_TEXT,
    borderRadius: scale(16),
    marginTop: scale(32),
  },
  boxCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '40%',
    padding: scale(16),
  },
  boxColMainContent: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(48),
  },
  boxColSecondaryContent: {
    color: Colors.WHITE,
    fontFamily: Fonts.LIGHT,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
    lineHeight: Dimen.FONT_SIZE_DEFAULT,
  },
  separator: {
    marginVertical: scale(16),
    backgroundColor: Colors.WHITE,
    width: 1,
  },
  optionRow: {
    paddingHorizontal: scale(48),
    paddingVertical: scale(32),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  optionText: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  chevron: {
    height: scale(20),
    width: scale(20),
  },
  divisor: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  divisorLine: {
    height: .5,
    backgroundColor: Colors.PRIMARY_TEXT,
    flex: 1,
    marginHorizontal: scale(16),
  },
  divisorText: {
    color: Colors.BTN_PRIMARY,
    fontFamily: Fonts.BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
  btn: {
    marginTop: scale(16),
    marginBottom: scale(200)
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

const mapStateToProps = state => ({
  completedChallenges: progressSelectors.selectCompletedChallenges(state),
  levelsCompleted: levelSelectors.selectCurrentLevel(state) - 1,
  settings: settingsSelectors.selectSettings(state),
  user: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(UserProfile);
