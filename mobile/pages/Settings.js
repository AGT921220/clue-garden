import React from 'react';
import { Text, ScrollView, Switch, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';
import { SettingsCreators, settingsSelectors } from '@clue-garden/core';

import TimeInput from '../components/TimeInput';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const Settings = ({ settings, dispatch }) => {
  const updateSetting = React.useCallback(key => value => {
    dispatch(SettingsCreators.requestUpdateSettings({ [key]: value }));
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ScrollView contentContainerStyle={styles.self}>
        <Text style={styles.title}>{t('settings')}</Text>

        <View style={styles.row}>
          <Text style={styles.option}>{t('notify me to pick my daily challenge')}</Text>
          <Switch value={settings.notifications} onValueChange={updateSetting('notifications')} />
        </View>

        {
          settings.notifications ?
            <View style={styles.row}>
              <Text style={styles.option}>{t('when do you want to get notified?')}</Text>
              <TimeInput value={settings.hour} onChangeValue={updateSetting('hour')} />
            </View> :
            null
        }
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
    alignItems: 'flex-start',
    paddingHorizontal: scale(24)
  },
  title: {
    alignSelf: 'stretch',
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
    marginVertical: scale(8),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginVertical: scale(16),
  },
  option: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    width: '75%'
  },
});

const mapStateToProps = state => ({
  settings: settingsSelectors.selectSettings(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(Settings);
