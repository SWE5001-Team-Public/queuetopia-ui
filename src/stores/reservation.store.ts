import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface ReservationState {
  status: string;
  setStatus: (status: string) => void;
  reset: () => void;
}

const useReservationStore = create<ReservationState>()(
  devtools(
    persist(
      (set) => ({
        status: 'Status' as string,
        setStatus: (status: string) => set({ status }),
        reset: () => set({ status: 'Status' as string }),
      }),
      { name: 'reservation-storage' }
    )
  )
);

export { useReservationStore };
