import { useAuthStore } from '@/stores/auth/auth-store';
import { operations, type ApiResponseAuthResponse } from '@repo/api';
import axios from 'axios';

const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

let refreshPromise: Promise<string | null> | null = null;

export const refreshAccessToken = async (): Promise<string | null> => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post(operations.refreshToken.path)
      .then(({ data }: { data: ApiResponseAuthResponse }) => {
        const accessToken = data.data?.accessToken ?? null;

        useAuthStore.getState().authenticated(accessToken);

        return accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};
