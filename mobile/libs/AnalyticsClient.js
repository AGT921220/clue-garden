import * as Analytics from 'expo-firebase-analytics';

const setUserId = async (userId) => {
  await Analytics.setUserId(userId);
}

const setCurrentScreen = async (currentScreen) => {
  await Analytics.setCurrentScreen(currentScreen);
}

const logEvent = async (name, properties) => {
  await Analytics.logEvent(name, properties);
}

export default {
  setUserId,
  setCurrentScreen,
  logEvent,
};
