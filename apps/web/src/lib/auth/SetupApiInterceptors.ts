import { AXIOS_INSTANCE, type ApiErrorResponse } from '@repo/api';
import { refreshAccessToken } from './AuthRefresh';
import type { AxiosError } from 'axios';
import { useAuthStore } from '@/stores/auth';

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

AXIOS_INSTANCE.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

export const setupApiInterceptors = (onRefreshFailed: () => void) => {
  AXIOS_INSTANCE.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiErrorResponse>) => {
      const originalRequest = error.config;

      if (error.response?.data.code !== 10107 || !originalRequest || originalRequest._retry) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        await refreshAccessToken();

        return AXIOS_INSTANCE(originalRequest);
      } catch (refreshError) {
        onRefreshFailed();

        return Promise.reject(refreshError);
      }
    },
  );
};
