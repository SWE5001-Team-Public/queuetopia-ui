import { fetchReservationStatus } from '@/api/reservation.api';
import CancelReservationButton from '@/components/reservation/CancelReservationButton';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useParams } from 'react-router-dom';

const CenteredContainer = ({ children }: { children: React.ReactNode }) => (
  <div className='flex max-h-screen min-h-screen flex-col place-content-center items-center gap-4'>
    {children}
  </div>
);

const ReservationStatusPage = () => {
  const { queueId } = useParams();

  const {
    data: queue,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['queue', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchReservationStatus(queueId ?? '', signal),
  });

  if (isLoading) {
    return (
      <CenteredContainer>
        <h1 className='text-2xl font-semibold uppercase'>Loading...</h1>
      </CenteredContainer>
    );
  }

  if (error) {
    return (
      <CenteredContainer>
        <h1 className='text-2xl font-semibold uppercase'>Error</h1>
      </CenteredContainer>
    );
  }

  const formatQueueNumber = (alias?: string, queueNo?: number): string => {
    if (!queueNo) return '';
    return alias ? `${alias}-${queueNo}` : `${queueNo}`;
  };

  const formatDateTime = (dateString?: string | null) => {
    if (!dateString) return null;

    return (
      <div className='flex flex-col items-center pt-4 text-sm'>
        <div>Reserved at:</div>
        <div>{dayjs(dateString).format('MMMM D, YYYY h:mm A')}</div>
      </div>
    );
  };

  return (
    <>
      {queueId && (
        <CenteredContainer>
          <h1 className='text-2xl font-semibold uppercase lg:text-4xl'>
            {queue?.storeName ?? 'Store'}
          </h1>
          <div className='flex flex-col items-center pt-4'>
            <div className='text-sm font-semibold'>Your Queue:</div>
            <div className='text-5xl font-semibold'>
              {formatQueueNumber(queue?.alias, queue?.queueNo)}
            </div>
          </div>
          <div>Pax: {queue?.pax}</div>
          {formatDateTime(queue?.createdAt)}
          <CancelReservationButton queue={queue} />
        </CenteredContainer>
      )}
    </>
  );
};

export default ReservationStatusPage;
