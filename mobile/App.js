import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Provider } from 'react-redux';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';

import AppLoadingIndicator from './components/AppLoadingIndicator';
import AppErrorModal from './components/AppErrorModal';
import TopBar from './components/TopBar';
import Navigator from './navigation/Navigator';
import store from './store';
import { Colors } from './constants';

async function loadAssets() {
  await Font.loadAsync({
    "Ionicons": require('./assets/fonts/Ionicons.ttf'),
    "ConfigRounded-Light": require('./assets/fonts/ConfigRounded-Light.otf'),
    "ConfigRounded-Regular": require('./assets/fonts/ConfigRounded-Regular.otf'),
    "ConfigRounded-Bold": require('./assets/fonts/ConfigRounded-Bold.otf'),
    "ConfigRounded-ExtraBold": require('./assets/fonts/ConfigRounded-ExtraBold.otf'),
    "ConfigRounded-Black": require('./assets/fonts/ConfigRounded-Black.otf'),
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
      <View style={styles.self}>
        <AppLoadingIndicator />
        <AppErrorModal />
        <TopBar />
        <Navigator />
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
  self: {
    flex: 1,
    backgroundColor: Colors.BG_BEIGE,
  },
});
