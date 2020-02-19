import React from 'react';
import { Text, Switch, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';
import { SettingsCreators, settingsSelectors } from '@clue-garden/core';

import TimeInput from '../components/TimeInput';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const ReminderSettings = ({ style, hideTitle, settings, updateSetting }) => {
  return (
    <View style={style}>
      {!hideTitle ? <Text style={styles.title}>{t('settings')}</Text> : <></>}

      <View style={styles.row}>
        <Text style={styles.option}>{t('allow notifications')}</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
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

ReminderSettings.propTypes = {
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
  hideTitle: PropTypes.bool,
  settings: PropTypes.shape({
    notifications: PropTypes.bool,
    hour: PropTypes.number,
  }).isRequired,
  updateSetting: PropTypes.func,
};

ReminderSettings.defaultProps = {
  style: {},
  hideTitle: false,
  updateSetting: () => {},
};

export default ReminderSettings;
