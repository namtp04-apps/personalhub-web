import { useContext } from 'react';
import { UserContext } from './user-context';

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('UserProvider must be wrapped entire app.');
  }

  return context;
}
