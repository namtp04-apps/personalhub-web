import axios from 'axios';
import { operations, setAccessToken, type ApiResponseAuthResponse } from '@repo/api';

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

        setAccessToken(token);

        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};
