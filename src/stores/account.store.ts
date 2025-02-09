import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { User } from '@/types/Account';

interface AccountState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

const useAccountStore = create<AccountState>()(
  devtools(
    persist(
      (set) => ({
        isLoading: false,
        setIsLoading: (isLoading) => set({ isLoading }),
        error: null,
        setError: (error) => set({ error }),
        user: null,
        setUser: (user) => set({ user }),
        logout: () => set({ user: null }),
      }),
      { name: 'account-storage' }
    )
  )
);

export { useAccountStore };
