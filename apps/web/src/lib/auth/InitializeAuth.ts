import { setAccessToken } from '@repo/api';
import { ACCESS_TOKEN_STORAGE_KEY } from './constant';

export const initializeAuth = () => {
  const accessToken = localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
  setAccessToken(accessToken);
};
