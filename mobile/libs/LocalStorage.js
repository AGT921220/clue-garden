import { AsyncStorage } from 'react-native'

export default class LocalStorage {
  static STORE_KEY = {
    SESSION_TOKEN: '@session-token',
  };

  static setSecureStorage = async ({value, key}) => {
    try {
      return await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      return e;
    }
  };

  static getSecureStorage = async ({key}) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value && JSON.parse(value);
    } catch (e) {
      return e;
    }
  };

  static removeSecureStorage = async ({key}) => {
    try {
      return await AsyncStorage.removeItem(key);
    } catch (e) {
      return e;
    }
  };
}
