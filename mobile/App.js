import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Provider } from 'react-redux';
import { AppLoading, Linking } from 'expo';
import * as Font from 'expo-font';
import { Asset } from 'expo-asset';

import AppLoadingIndicator from './components/AppLoadingIndicator';
import AppErrorModal from './components/AppErrorModal';
import AppNavigator from './navigation/AppNavigator';
import NavigationService from './navigation/NavigationService';
import store from './store';

function cacheImages(images) {
  return images.map(image => {
    if (typeof image === 'string') {
      return Image.prefetch(image);
    } else {
      return Asset.fromModule(image).downloadAsync();
    }
  });
}

async function loadAssets() {
  await Font.loadAsync({
    "FontAwesome5Brands": require('./assets/fonts/FontAwesome5_Brands.ttf'),
    "ConfigRounded-Light": require('./assets/fonts/ConfigRounded-Light.otf'),
    "ConfigRounded-Regular": require('./assets/fonts/ConfigRounded-Regular.otf'),
    "ConfigRounded-Bold": require('./assets/fonts/ConfigRounded-Bold.otf'),
    "ConfigRounded-ExtraBold": require('./assets/fonts/ConfigRounded-ExtraBold.otf'),
    "ConfigRounded-Black": require('./assets/fonts/ConfigRounded-Black.otf'),
  });

  await Promise.all(cacheImages([
    require('./assets/login-background.png'),
    require('./assets/login-logo.png'),
    require('./assets/roulette.png'),
  ]));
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
        <AppNavigator
          ref={navigatorRef => {
            NavigationService.setTopLevelNavigator(navigatorRef);
          }}
          uriPrefix={Linking.makeUrl('/')}
        />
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
  },
});
