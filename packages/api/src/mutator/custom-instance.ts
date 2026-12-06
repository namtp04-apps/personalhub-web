import axios, { type AxiosRequestConfig } from 'axios';
import type { ApiErrorResponse } from '../models';

let accessToken: string | null = null;

export const AXIOS_INSTANCE = axios.create({
  withCredentials: true,
});

export const getAccessToken = () => accessToken;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const setApiBaseUrl = (baseURL: string) => {
  AXIOS_INSTANCE.defaults.baseURL = baseURL;
};

AXIOS_INSTANCE.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

export const customInstance = <T>(config: AxiosRequestConfig): Promise<T> => {
  return AXIOS_INSTANCE(config).then(({ data }) => data);
};

export type ErrorType<T = ApiErrorResponse> = import('axios').AxiosError<T>;
export type BodyType<T> = T;
