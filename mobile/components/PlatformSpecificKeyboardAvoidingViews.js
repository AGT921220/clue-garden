import { Fragment } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';

export const KeyboardAvoidingViewIos = Platform.select({
  ios: KeyboardAvoidingView,
  android: Fragment,
});

export const KeyboardAvoidingViewAndroid = Platform.select({
  ios: Fragment,
  android: KeyboardAvoidingView,
});
