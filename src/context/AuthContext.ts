import { createContext } from 'react';
import { User } from '@/types/Account';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean | undefined>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
