import React from 'react';
import { connect } from 'react-redux';
import { LoadingIndicator } from 'react-native-expo-fancy-alerts';
import { loadingSelectors } from '@clue-garden/core';

const AppLoadingIndicator = ({ isLoading }) => {
  return <LoadingIndicator visible={isLoading} />;
}

const mapStateToProps = state => ({
  isLoading: loadingSelectors.selectAppLoading(state)
});

export default connect(
  mapStateToProps,
)(AppLoadingIndicator);
