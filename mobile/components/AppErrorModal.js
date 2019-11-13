import React from 'react';
import { Platform } from 'react-native';
import { connect } from 'react-redux';
import { FancyAlert } from 'react-native-expo-fancy-alerts';
import { Ionicons } from '@expo/vector-icons';
import { errorSelectors, ErrorCreators } from '@clue-garden/core';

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
    btnText="OK"
    customize={{
      accentColor: '#C3272B',
      backgroundColor: '#EEEEEE',
      contentTextStyle: {
        fontFamily: Fonts.REGULAR,
        fontSize: Dimen.FONT_SIZE_DEFAULT,
      },
      btnTextStyle: {
        color: Colors.WHITE,
        fontFamily: Fonts.REGULAR,
        fontSize: Dimen.FONT_SIZE_DEFAULT,
        marginLeft: 8,
      },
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
