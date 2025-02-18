import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Store } from '@/types/Store';

interface StoreState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  store: Store | null;
  setStore: (store: Store | null) => void;
  stores: Store[];
  setStores: (stores: Store[]) => void;
}

const useStoreStore = create<StoreState>()(
  devtools(
    persist(
      (set) => ({
        isLoading: false,
        setIsLoading: (isLoading) => set({ isLoading }),
        error: null,
        setError: (error) => set({ error }),
        store: null,
        setStore: (store) => set({ store }),
        stores: [],
        setStores: (stores) => set({ stores }),
      }),
      { name: 'store-storage' }
    )
  )
);

export { useStoreStore };
