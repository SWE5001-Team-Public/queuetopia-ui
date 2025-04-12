import { createContext } from 'react';
import { LoginRequest, User } from '@/types/Account';

interface AuthContextType {
  user: User | null;
  login: (req: LoginRequest, signal: AbortSignal) => Promise<boolean | undefined>;
  logout: (signal: AbortSignal) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
