import React from 'react';
import { Platform } from 'react-native';
import { connect } from 'react-redux';
import { FancyAlert } from 'react-native-expo-fancy-alerts';
import { Ionicons } from '@expo/vector-icons';
import { errorSelectors, ErrorCreators } from '@clue-garden/core';
import { translate as t } from '../intl';

const AppErrorModal = ({ hasError, error, dispatch }) => {
  const onRequestClose = React.useCallback(
    () => {
      dispatch(ErrorCreators.hideError());
    },
    [dispatch],
  );

  return <FancyAlert
    btnText="OK"
    customize={{
      accentColor: '#C3272B',
      backgroundColor: '#1B1B1B',
      btnTextStyle: {
        color: '#FFFFFF',
        marginLeft: 8
      },
      contentTextStyle: {
        color: '#FFFFFF'
      }
    }}
    message={error ? t(error.message) : ''}
    icon={<Ionicons
      name={Platform.select({ ios: 'ios-close', android: 'md-close' })}
      size={36}
      color="#FFFFFF"
    />}
    onRequestClose={onRequestClose}
    visible={hasError}
  />;
}

const mapStateToProps = state => ({
  hasError: errorSelectors.selectHasError(state),
  error: errorSelectors.selectAppError(state)
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(AppErrorModal);
