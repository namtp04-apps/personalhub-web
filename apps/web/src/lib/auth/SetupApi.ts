import { ACCESS_TOKEN_STORAGE_KEY } from './constant';
import { setupApiInterceptors } from './SetupApiInterceptors';
import { setAccessToken } from '@repo/api';

export const setupApi = () => {
  setupApiInterceptors(() => {
    setAccessToken(null);
    localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);

    window.location.href = '/login';
  });
};
