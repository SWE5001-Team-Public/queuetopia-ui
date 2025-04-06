import { queryClient } from '@/api/client';
import { editReservation } from '@/api/reservation.api';
import { useReservationStore } from '@/store';
import { EditReservationStatus, Reservation } from '@/types/Reservation';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

interface MissButtonProps {
  reservation: Reservation;
}

const MissButton: React.FC<MissButtonProps> = ({ reservation }) => {
  const resetStatus = useReservationStore((state) => state.reset);

  const callReservationMutation = useMutation({
    mutationFn: (reservation: EditReservationStatus) =>
      editReservation(reservation, new AbortController().signal),
  });

  const handleMiss = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (reservation) {
      await toast.promise(
        callReservationMutation.mutateAsync({
          id: reservation.id,
          status: 'Missed',
        }),
        {
          loading: 'Skipping customer...',
          success: 'Successfully skipped the customer!',
          error: 'Failed to skip the customer. Please try again.',
        }
      );
      queryClient.invalidateQueries({
        queryKey: ['reservations'],
      });
      resetStatus();
    }
  };

  if (['Waiting', 'Missed', 'Seated', 'Cancelled'].includes(reservation.status)) {
    return null;
  }

  return (
    <button
      className='btn btn-warning btn-sm'
      onClick={handleMiss}
    >
      Miss
    </button>
  );
};

export default MissButton;
