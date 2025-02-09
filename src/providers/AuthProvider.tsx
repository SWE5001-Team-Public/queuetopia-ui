import { ReactNode, useMemo } from 'react';
import { useAccountStore } from '../store';
import { login, logout } from '../actions/account.action';
import { AuthContext } from '../context/AuthContext';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const user = useAccountStore((state) => state.user);
  const authValue = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
};
