import { setApiBaseUrl } from '@repo/api';
import { initializeAuth, setupApi } from './lib';

export function bootstrap() {
  setApiBaseUrl(import.meta.env.VITE_API_URL);
  initializeAuth();
  setupApi();
}
