import React from 'react';
import { Button, InputAccessoryView as IAV, Platform, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';

import { translate as t } from '../../intl';

const InputAccessoryView = ({ nativeId, onPressDone }) => {
  return Platform.select({
    ios: (
      <IAV nativeID={nativeId}>
        <View style={styles.self}>
          <Button
            onPress={onPressDone}
            title={t('Done')}
          />
        </View>
      </IAV>
    ),
    android: null,
  });
}

const styles = StyleSheet.create({
  self: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#EEEEEE',
  }
});

InputAccessoryView.propTypes = {
  nativeId: PropTypes.string.isRequired,
  onPressDone: PropTypes.func.isRequired,
};
 
export default InputAccessoryView;

