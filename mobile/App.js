import React from 'react';
import { StyleSheet, View, ImageBackground, StatusBar, Image } from 'react-native';
import { Provider } from 'react-redux';
import { AppLoading, Linking, SplashScreen } from 'expo';
import * as Font from 'expo-font';
import { Asset } from 'expo-asset';
import { PersistGate } from 'redux-persist/integration/react'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Analytics from 'expo-firebase-analytics';

import AppLoadingIndicator from './components/AppLoadingIndicator';
import AppErrorModal from './components/AppErrorModal';
import AppNavigator from './navigation/AppNavigator';
import NavigationService from './navigation/NavigationService';
import configureStore from './store';

import splash from './assets/splash.png';

SplashScreen.preventAutoHide();
setTimeout(SplashScreen.hide, 5000);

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
    "FontAwesome5": require('./assets/fonts/FontAwesome5_Regular.ttf'),
    "FontAwesome5Brands": require('./assets/fonts/FontAwesome5_Brands.ttf'),
    "ConfigRounded-Light": require('./assets/fonts/ConfigRounded-Light.otf'),
    "ConfigRounded-Regular": require('./assets/fonts/ConfigRounded-Regular.otf'),
    "ConfigRounded-Bold": require('./assets/fonts/ConfigRounded-Bold.otf'),
    "ConfigRounded-SemiBold": require('./assets/fonts/ConfigRounded-SemiBold.otf'),
    "ConfigRounded-BoldItalic": require('./assets/fonts/ConfigRounded-BoldItalic.otf'),
    "ConfigRounded-ExtraBold": require('./assets/fonts/ConfigRounded-ExtraBold.otf'),
    "ConfigRounded-Black": require('./assets/fonts/ConfigRounded-Black.otf'),
  });

  await Promise.all(cacheImages([
    // root
    require('./assets/all-completed-bg.png'),
    require('./assets/app_logo_h.png'),
    require('./assets/feedback-background.png'),
    require('./assets/line-arrow.png'),
    require('./assets/login-background.png'),
    require('./assets/login-logo.png'),
    require('./assets/logo-and-name.png'),
    require('./assets/logo-inverted.png'),
    require('./assets/logo-white.png'),
    require('./assets/plus-ten.png'),
    require('./assets/roulette.png'),
    require('./assets/science.png'),
    require('./assets/splash.png'),
    require('./assets/text-input-bg.png'),
    require('./assets/trophy.png'),
    require('./assets/tutorial-background.png'),
    require('./assets/welcome-tutorial-logo.png'),
    // icons
    require('./assets/icons/about-icon.png'),
    require('./assets/icons/about-icon-active.png'),
    require('./assets/icons/about-icon-white.png'),
    require('./assets/icons/chevron-down.png'),
    require('./assets/icons/chevron-right.png'),
    require('./assets/icons/chevron-up.png'),
    require('./assets/icons/faqs-icon.png'),
    require('./assets/icons/faqs-icon-active.png'),
    require('./assets/icons/faqs-icon-white.png'),
    require('./assets/icons/hamburger.png'),
    require('./assets/icons/home-icon.png'),
    require('./assets/icons/home-icon-active.png'),
    require('./assets/icons/home-icon-white.png'),
    require('./assets/icons/profile.png'),
    require('./assets/icons/progress-icon.png'),
    require('./assets/icons/progress-icon-white.png'),
    require('./assets/icons/progress-icon-white-t.png'),
    require('./assets/icons/settings-icon.png'),
    require('./assets/icons/settings-icon-white.png'),
    require('./assets/icons/tutorial-icon.png'),
    require('./assets/icons/tutorial-icon-active.png'),
    // topics
    require('./assets/topics/focus-bg.png'),
    require('./assets/topics/focus-logo.png'),
    require('./assets/topics/hope-bg.png'),
    require('./assets/topics/hope-logo.png'),
    require('./assets/topics/love-bg.png'),
    require('./assets/topics/love-logo.png'),
    require('./assets/topics/nature-bg.png'),
    require('./assets/topics/nature-logo.png'),
    require('./assets/topics/purity-bg.png'),
    require('./assets/topics/purity-logo.png'),
    require('./assets/topics/wisdom-bg.png'),
    require('./assets/topics/wisdom-logo.png'),
    require('./assets/topics/wonder-bg.png'),
    require('./assets/topics/wonder-logo.png'),
    // tutorial
    require('./assets/tutorial/final-logo.png'),
    require('./assets/tutorial/tutorial-1.png'),
    require('./assets/tutorial/tutorial-2.png'),
    require('./assets/tutorial/tutorial-3.png'),
    require('./assets/tutorial/tutorial-4.png'),
    require('./assets/tutorial/tutorial-5.png'),
  ]));
}

const { store, persistor } = configureStore();

// Get the current screen from the navigation state
function getActiveRouteName(navigationState) {
  if (!navigationState) return null;
  const route = navigationState.routes[navigationState.index];
  // Parse the nested navigators
  if (route.routes) return getActiveRouteName(route);
  return route.routeName;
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
      <SafeAreaProvider>
        <PersistGate loading={<AppLoadingIndicator />} persistor={persistor}>
          <ImageBackground style={styles.self} source={splash} resizeMode="cover">
            <StatusBar barStyle="dark-content" />
            <AppLoadingIndicator />
            <AppErrorModal />
            <AppNavigator
              ref={navigatorRef => {
                NavigationService.setTopLevelNavigator(navigatorRef);
                store.dispatch({ type: 'INIT' });
              }}
              uriPrefix={Linking.makeUrl('/')}
              onNavigationStateChange={async (prevState, currentState) => {
                const currentScreen = getActiveRouteName(currentState);
                const prevScreen = getActiveRouteName(prevState);
                if (prevScreen !== currentScreen) {
                  // Update Firebase with the name of your screen
                  await Analytics.setCurrentScreen(currentScreen);
                }
              }}
            />
          </ImageBackground>
        </PersistGate>
      </SafeAreaProvider>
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
