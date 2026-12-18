import type { GetProfileUseCaseResult } from '@repo/api';
import { createContext } from 'react';

export type UserPreferences = {};
export type UserContextValue = {
  profile?: GetProfileUseCaseResult;
};

export const UserContext = createContext<UserContextValue | undefined>(undefined);
