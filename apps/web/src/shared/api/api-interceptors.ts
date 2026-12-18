import type { ApiErrorResponse } from '@repo/api';
import { AUTHORIZATION_KEY } from './constant';
import { CLIENT_INSTANCE } from './axios-instance';
import type { AxiosError } from 'axios';

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

interface SetupApiInterceptorsOptions {
  getAccessToken: () => string | null;
  refreshAccessToken: () => Promise<string | null>;
  onRefreshFailed: () => void;
}

export const setupApiInterceptors = ({
  getAccessToken,
  onRefreshFailed,
  refreshAccessToken,
}: SetupApiInterceptorsOptions) => {
  const requestInterceptor = CLIENT_INSTANCE.interceptors.request.use((config) => {
    const accessToken = getAccessToken();

    if (accessToken) {
      config.headers.set(AUTHORIZATION_KEY, `Bearer ${accessToken}`);
    }

    return config;
  });

  const responseInterceptor = CLIENT_INSTANCE.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiErrorResponse>) => {
      const originalRequest = error.config;

      if (error.response?.data.code !== 'INVALID_ACCESS_TOKEN' || !originalRequest || originalRequest._retry) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        await refreshAccessToken();

        return CLIENT_INSTANCE(originalRequest);
      } catch (error) {
        onRefreshFailed();

        return Promise.reject(error);
      }
    },
  );

  return () => {
    CLIENT_INSTANCE.interceptors.response.eject(responseInterceptor),
      CLIENT_INSTANCE.interceptors.request.eject(requestInterceptor);
  };
};
