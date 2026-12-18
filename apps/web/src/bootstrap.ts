import { setApiBaseUrl } from '@repo/api';
import { setupApi } from './setup/setup-api';

export function bootstrap() {
  setApiBaseUrl(import.meta.env.VITE_API_URL);
  setupApi();
}
