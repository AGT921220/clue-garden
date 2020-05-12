import React from 'react';
import { Text, Switch, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import TimeInput from '../components/TimeInput';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const ReminderSettings = ({ style, settings, updateSetting }) => {
  return (
    <View style={style}>
      <View style={styles.row}>
        <Text style={styles.option}>{t('Enable daily reminders')}</Text>
        <Switch
          ios_backgroundColor="grey"
          trackColor={{false:"grey", true: Colors.TITLES}}
          value={settings.notifications}
          onValueChange={updateSetting('notifications')}
        />
      </View>

      {
        settings.notifications ?
          <View style={styles.row}>
            <Text style={styles.option}>{t('Set reminders to')}</Text>
            <TimeInput value={settings.hour} onChangeValue={updateSetting('hour')} />
          </View> :
          null
      }
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginVertical: scale(4),
  },
  option: {
    color: '#ADA572',
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
    width: '75%'
  },
});

ReminderSettings.propTypes = {
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
  settings: PropTypes.shape({
    notifications: PropTypes.bool,
    hour: PropTypes.number,
  }).isRequired,
  updateSetting: PropTypes.func,
};

ReminderSettings.defaultProps = {
  style: {},
  updateSetting: () => {},
};

export default ReminderSettings;
