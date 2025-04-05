import { cancelReservation } from '@/api/reservation.api';
import { EditReservationStatus, ReservationStatus } from '@/types/Reservation';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface CancelReservationButtonProps {
  queue: ReservationStatus | undefined;
}

const CancelReservationButton: React.FC<CancelReservationButtonProps> = ({ queue }) => {
  const navigate = useNavigate();

  const cancelReservationMutation = useMutation({
    mutationFn: (queue: EditReservationStatus) =>
      cancelReservation(queue, new AbortController().signal),
    onSuccess: (response) => {
      navigate(`/queue/join/${response.queueId}`);
    },
  });

  const handleCancelQueue = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (queue) {
      await toast.promise(
        cancelReservationMutation.mutateAsync({
          id: queue.id,
          status: queue.status, // Status controlled by the API method
        }),
        {
          loading: 'Cancelling your reservation...',
          success: 'Successfully cancelled the reservation!',
          error: 'Failed to cancel the reservation. Please try again.',
        }
      );
    }
  };

  if (['Seated', 'Cancelled'].includes(queue?.status ?? '')) {
    return null;
  }

  return (
    <button
      className='btn btn-error btn-wide mt-8'
      onClick={handleCancelQueue}
    >
      Cancel Reservation
    </button>
  );
};

export default CancelReservationButton;
