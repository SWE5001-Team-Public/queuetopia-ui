import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Queue } from '@/types/Queue';

interface QueueState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  queue: Queue | null;
  setQueue: (queue: Queue | null) => void;
  queues: Queue[];
  setQueues: (queues: Queue[]) => void;
  reset: () => void;
}

const useQueueStore = create<QueueState>()(
  devtools(
    persist(
      (set) => ({
        isLoading: false,
        setIsLoading: (isLoading) => set({ isLoading }),
        error: null,
        setError: (error) => set({ error }),
        queue: null,
        setQueue: (queue: Queue | null) => set({ queue }),
        queues: [],
        setQueues: (queues: Queue[]) => set({ queues }),
        reset: () => set({ queue: null, queues: [], isLoading: false, error: null }),
      }),
      { name: 'queue-storage' }
    )
  )
);

export { useQueueStore };
