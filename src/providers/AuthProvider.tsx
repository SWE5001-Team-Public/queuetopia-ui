import { ReactNode, useMemo } from 'react';
import { useAccountStore } from '../store';
import { AuthContext } from '../context/AuthContext';
import { login, logout, verifySession } from '@/api/account.api';
import { useQuery } from '@tanstack/react-query';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const user = useAccountStore((state) => state.user);
  const session = useAccountStore((state) => state.session);

  // Session check query that runs every minute
  useQuery({
    queryKey: ['sessionCheck', session],
    queryFn: () => verifySession(new AbortController().signal),
    refetchInterval: 60000, // run every minute (60000ms)
    enabled: !!session,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });

  const authValue = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
};
