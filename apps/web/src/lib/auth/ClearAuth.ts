import { setAccessToken } from '@repo/api';
import { ACCESS_TOKEN_STORAGE_KEY } from './constant';

export const clearAuth = () => {
  localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
  setAccessToken(null);
};
