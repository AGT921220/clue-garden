import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { AppLoading } from 'expo';
import * as Font from 'expo-font'

import AppLoadingIndicator from './components/AppLoadingIndicator';
import AppErrorModal from './components/AppErrorModal';
import store from './store';

async function loadAssets() {
  await Font.loadAsync({
    "Ionicons": require('./assets/fonts/Ionicons.ttf')
  });
}

export default function App() {
  const [ready, setReady] = React.useState(false);

  const onLoadingFinish = React.useCallback(
    () => {
      setReady(true);
    },
    [setReady],
  );

  return ready ? (
    <Provider store={store}>
      <AppLoadingIndicator />
      <AppErrorModal />
      <View style={styles.container}>
        <Text>Open up App.js to start working on your app!</Text>
      </View>
    </Provider>
  ) : (
    <AppLoading
      startAsync={loadAssets}
      onFinish={onLoadingFinish}
      onError={console.warn}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
