import type { RegisterRequest } from '@repo/api';
import type { RegisterSchemaValues } from '../schemas';

export const registerMapper = {
  toRequest(values: RegisterSchemaValues): RegisterRequest {
    return {
      email: values.email,
      password: values.password,
      confirmPassword: values.confirmPassword,
      firstName: values.firstName,
      lastName: values.lastName,
      dob: values.dob,
      timezone: values.timezone,
    };
  },
};
