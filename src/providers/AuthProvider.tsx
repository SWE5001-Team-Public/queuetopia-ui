import { ReactNode, useMemo } from 'react';
import { useAccountStore } from '../store';
import { AuthContext } from '../context/AuthContext';
import { login, logout } from '@/api/account.api';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const user = useAccountStore((state) => state.user);
  const authValue = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
};
