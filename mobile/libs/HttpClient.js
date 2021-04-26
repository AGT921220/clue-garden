import axios from 'axios';
import humps from 'humps';

import LocalStorage from './LocalStorage';

const BASE_URL = 'https://dev.cluegarden.com'

const getToken = async () => {
  const jsonSession = await LocalStorage.getSecureStorage({
    key: LocalStorage.STORE_KEY.SESSION_TOKEN,
  });
  if (jsonSession) {

    const {accessToken: token} = jsonSession;
    return token;
  }
  return null
};

class HttpClient {
  static async headers() {
    const token = await getToken();
    if (token) {
      return {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json;charset=UTF-8',
        'Access-Control-Allow-Origin': '*'
      };
    }
    return {
      'Content-Type': 'application/json;charset=UTF-8',
      'Access-Control-Allow-Origin': '*'
    };
  }

  static handleError(error) {
    if (axios.isCancel(error)) {
      // request cancelled
    } else {
      throw error;
    }
  }

  get = async (url, params) => {
    try {
      const headers = await HttpClient.headers();
      const result = await axios.get(`${BASE_URL}/${url}`, {
        headers,
        params: humps.decamelizeKeys(params),
      });
      return humps.camelizeKeys(result.data);
    } catch (error) {
      return HttpClient.handleError(error);
    }
  };

  post = async (url, body) => {
    try {
      const headers = await HttpClient.headers();
      const result = await axios.post(
        `${BASE_URL}/${url}`,
        humps.decamelizeKeys(body),
        {
          headers,
        },
      );
      return humps.camelizeKeys(result.data);
    } catch (error) {
      return HttpClient.handleError(error);
    }
  };

  delete = async (url, params) => {
    try {
      const headers = await HttpClient.headers();
      const result = await axios.delete(`${BASE_URL}/${url}`, {
        headers,
        params: humps.decamelizeKeys(params),
      });
      return humps.camelizeKeys(result.data);
    } catch (error) {
      return HttpClient.handleError(error);
    }
  };

  put = async (url, body) => {
    try {
      const headers = await HttpClient.headers();
      const result = await axios.put(
        `${BASE_URL}/${url}`,
        humps.decamelizeKeys(body),
        {
          headers,
        },
      );
      return humps.camelizeKeys(result.data);
    } catch (error) {
      return HttpClient.handleError(error);
    }
  };

  patch = async (url, body) => {
    try {
      const headers = await HttpClient.headers();
      const result = await axios.patch(
        `${BASE_URL}/${url}`,
        humps.decamelizeKeys(body),
        {
          headers,
        },
      );
      return humps.camelizeKeys(result.data);
    } catch (error) {
      return HttpClient.handleError(error);
    }
  };
}

export default new HttpClient();
