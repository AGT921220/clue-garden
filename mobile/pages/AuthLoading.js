import React from 'react';
import { connect } from 'react-redux';
import { View, ActivityIndicator } from 'react-native';

const AuthLoading = ({ auth, navigation }) => {
  React.useEffect(() => {
    navigation.navigate(auth.uid ? 'App' : 'Auth');
  }, [auth]);

  return (
    <View>
      <ActivityIndicator />
    </View>
  )
}

export default connect(({ auth }) => ({ auth }))(AuthLoading);
