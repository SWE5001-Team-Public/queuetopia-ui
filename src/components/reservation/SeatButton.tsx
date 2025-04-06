import { queryClient } from '@/api/client';
import { editReservation } from '@/api/reservation.api';
import { useReservationStore } from '@/store';
import { EditReservationStatus, Reservation } from '@/types/Reservation';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

interface SeatButtonProps {
  reservation: Reservation;
}

const SeatButton: React.FC<SeatButtonProps> = ({ reservation }) => {
  const resetStatus = useReservationStore((state) => state.reset);

  const seatReservationMutation = useMutation({
    mutationFn: (reservation: EditReservationStatus) =>
      editReservation(reservation, new AbortController().signal),
  });

  const handleSeat = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (reservation) {
      await toast.promise(
        seatReservationMutation.mutateAsync({
          id: reservation.id,
          status: 'Seated',
        }),
        {
          loading: 'Seating customer...',
          success: 'Successfully seated the customer!',
          error: 'Failed to update the status. Please try again.',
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
      className='btn btn-success btn-sm'
      onClick={handleSeat}
    >
      Seat
    </button>
  );
};

export default SeatButton;
