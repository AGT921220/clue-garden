import React from 'react';
import { Platform, Text, View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { FancyAlert } from 'react-native-expo-fancy-alerts';
import { Ionicons } from '@expo/vector-icons';
import { errorSelectors, ErrorCreators } from '@clue-garden/core';

import Button from './Button';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

const AppErrorModal = ({ hasError, error, dispatch }) => {
  const onRequestClose = React.useCallback(
    () => {
      dispatch(ErrorCreators.hideError());
    },
    [dispatch],
  );

  return <FancyAlert
    style={styles.alert}
    icon={
      <View style={[ styles.icon, { borderRadius: 32 } ]}>
        <Ionicons
          name={Platform.select({ ios: 'ios-close', android: 'md-close' })}
          size={36}
          color="#FFFFFF"
        />
      </View>
    }
    onRequestClose={onRequestClose}
    visible={hasError}
  >
    <View style={styles.content}>
      <Text style={styles.contentText}>{error ? t(error.message) : ''}</Text>

      <Button type="primary" style={styles.btn} onPress={onRequestClose}>
        <Text style={styles.btnText}>{t('OK')}</Text>
      </Button>
    </View>
  </FancyAlert>;
}

const styles = StyleSheet.create({
  alert: {
    backgroundColor: '#EEEEEE',
  },
  icon: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#C3272B',
    width: '100%',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -16, 
    marginBottom: 16,
  },
  contentText: {
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    textAlign: 'center',
  },
  btn: {
    alignSelf: 'stretch',
    backgroundColor: '#C3272B',
    marginTop: 16,
  },
  btnText: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
  },
});

const mapStateToProps = state => ({
  hasError: errorSelectors.selectHasError(state),
  error: errorSelectors.selectAppError(state)
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(AppErrorModal);
