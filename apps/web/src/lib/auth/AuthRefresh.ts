import axios from 'axios';
import { operations, type ApiResponseAuthResponse } from '@repo/api';
import { useAuthStore } from '@/stores/auth';

const refreshClient = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_API_URL,
});

let refreshPromise: Promise<string | null> | null = null;

export const refreshAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post(operations.refreshToken.path)
      .then(({ data }: { data: ApiResponseAuthResponse }) => {
        const token = data.data?.accessToken || null;

        useAuthStore.getState().setAccessToken(token);

        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};
