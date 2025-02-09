import { createContext, useContext, ReactNode, useMemo } from 'react';
import { User } from '@/types/Account';
import { useAccountStore } from '../store';
import { login, logout } from '../actions/account.action';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean | undefined>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const user = useAccountStore((state) => state.user);
  const authValue = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
