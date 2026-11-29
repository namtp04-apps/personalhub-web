import axios, { type AxiosRequestConfig } from 'axios'
import type { ApiErrorResponse } from '../models'

export const AXIOS_INSTANCE = axios.create({
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const setApiBaseUrl = (baseURL: string) => {
  AXIOS_INSTANCE.defaults.baseURL = baseURL
}

export const customInstance = <T>(
  config: AxiosRequestConfig,
): Promise<T> => {
  return AXIOS_INSTANCE(config).then(({ data }) => data)
}

export type ErrorType<T = ApiErrorResponse> = import('axios').AxiosError<T>
export type BodyType<T> = T