import * as Analytics from 'expo-firebase-analytics';

const setUserId = async (userId) => {
  try {
    await Analytics.setUserId(userId);
  } catch (e) {
    console.log({e})
  }
}

const setCurrentScreen = async (currentScreen) => {
  try {
    await Analytics.setCurrentScreen(currentScreen);
  } catch (e) {
    console.log({e})
  }
}

const logEvent = async (name, properties) => {
  try {
    await Analytics.logEvent(name, properties);
  } catch (e) {
    console.log({e})
  }
}

export default {
  setUserId,
  setCurrentScreen,
  logEvent,
};
