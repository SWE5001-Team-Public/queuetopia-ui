import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Config } from '@/types/Config';

interface ConfigState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  queueTypes: Config[];
  setQueueTypes: (queueTypes: Config[]) => void;
  queueStatuses: Config[];
  setQueueStatuses: (queueStatuses: Config[]) => void;
  reset: () => void;
}

const useConfigStore = create<ConfigState>()(
  devtools(
    persist(
      (set) => ({
        isLoading: false,
        setIsLoading: (isLoading) => set({ isLoading }),
        error: null,
        setError: (error) => set({ error }),
        queueTypes: [],
        setQueueTypes: (queueTypes: Config[]) => set({ queueTypes }),
        queueStatuses: [],
        setQueueStatuses: (queueStatuses: Config[]) => set({ queueStatuses }),
        reset: () => set({ queueTypes: [], queueStatuses: [], isLoading: false, error: null }),
      }),
      { name: 'queue-storage' }
    )
  )
);

export { useConfigStore };
