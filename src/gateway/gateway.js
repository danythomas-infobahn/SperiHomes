import axios from 'axios';
import { decryptAccessToken } from '../utils/encryptionUtils';

const url =
  import.meta.env.VITE_API_ENDPOINT ??
  'https://spericornhomesapidev.spericorn.com/';

const Gateway = axios.create({
  baseURL: `${url}api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});
Gateway.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

Gateway.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    const decryptedAccessToken =
      token &&
      decryptAccessToken(
        token,
        import.meta.env.VITE_SECRET_KEY ?? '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'
      );
    if (decryptedAccessToken)
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${decryptedAccessToken}`,
      };
    return config;
  },
  (error) => {
    console.log('Interceptor error:', error);

    return Promise.reject(error);
  }
);

export default Gateway;
