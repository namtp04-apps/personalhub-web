import type { LoginRequest } from '@repo/api';
import type { LoginSchemaValues } from '../schemas';

export const loginMapper = {
  toRequest(values: LoginSchemaValues): LoginRequest {
    return {
      email: values.email,
      password: values.password,
    };
  },
};
