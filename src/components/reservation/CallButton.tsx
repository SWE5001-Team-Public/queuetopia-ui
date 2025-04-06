import { queryClient } from '@/api/client';
import { editReservation } from '@/api/reservation.api';
import { useReservationStore } from '@/store';
import { EditReservationStatus, Reservation } from '@/types/Reservation';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

interface CallButtonProps {
  reservation: Reservation;
}

const CallButton: React.FC<CallButtonProps> = ({ reservation }) => {
  const resetStatus = useReservationStore((state) => state.reset);

  const callReservationMutation = useMutation({
    mutationFn: (reservation: EditReservationStatus) =>
      editReservation(reservation, new AbortController().signal),
  });

  const handleCall = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (reservation) {
      await toast.promise(
        callReservationMutation.mutateAsync({
          id: reservation.id,
          status: 'Called',
        }),
        {
          loading: 'Notifying customer...',
          success: 'Successfully notified the customer!',
          error: 'Failed to notify the customer. Please try again.',
        }
      );
      queryClient.invalidateQueries({
        queryKey: ['reservations'],
      });
      resetStatus();
    }
  };

  if (['Seated', 'Cancelled'].includes(reservation.status)) {
    return null;
  }

  return (
    <button
      className='btn btn-primary btn-sm'
      onClick={handleCall}
    >
      Call
    </button>
  );
};

export default CallButton;
