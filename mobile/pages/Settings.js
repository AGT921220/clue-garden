import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { SettingsCreators, settingsSelectors } from '@clue-garden/core';

import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import ReminderSettings from '../components/ReminderSettings';
import { translate as t } from '../intl';

const Settings = ({ settings, dispatch }) => {
  const updateSetting = React.useCallback(key => value => {
    dispatch(SettingsCreators.requestUpdateSettings({ [key]: value }));
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ScrollView contentContainerStyle={styles.self}>
        <Text style={styles.title}>{t('Settings')}</Text>
        <ReminderSettings
          settings={settings}
          updateSetting={updateSetting}
        />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: scale(24)
  },
  title: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.EXTRA_BOLD,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginVertical: scale(8),
  },
});

const mapStateToProps = state => ({
  settings: settingsSelectors.selectSettings(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(Settings);
