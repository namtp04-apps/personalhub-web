import type { GetProfileUseCaseResult } from '@repo/api';
import { useMemo, useState, type PropsWithChildren } from 'react';
import { UserContext, type UserContextValue } from './user-context';

interface UserProviderProps extends PropsWithChildren {
  profile?: GetProfileUseCaseResult;
}

export const UserProvider = ({ profile: profileResult, children }: UserProviderProps) => {
  const [profile, setProfile] = useState(profileResult);

  const contextValue = useMemo<UserContextValue>(
    () => ({
      profile,
      setProfile,
    }),
    [profile],
  );

  console.log(profile);

  return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
};
