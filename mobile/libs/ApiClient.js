import HttpClient from './HttpClient';

const ApiClient = {
  getToken: () => {
    return HttpClient.post('oauth/token', {
      grantType: 'client_credentials',
      clientId: 3,
      clientSecret: 'HZkfODYFelNfyafm3REZ9Ieo0fuNZUmtBOlW2Cck'
    })
  },
  getChallenges: (level) => {
    return HttpClient.get(`/api/v1/level/${level}`);
  }
}

export default ApiClient;
