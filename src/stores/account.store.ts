import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Staff } from '@/types/Account';

interface AccountState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  user: Staff | null;
  setUser: (user: Staff | null) => void;
  session: string | null;
  setSession: (session: string | null) => void;
  reset: () => void;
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
        session: null,
        setSession: (session) => set({ session }),
        reset: () => set({ user: null, session: null, isLoading: false, error: null }),
      }),
      { name: 'account-storage' }
    )
  )
);

export { useAccountStore };
