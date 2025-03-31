import { fetchAvgWaitingTime, fetchReservationStatus } from '@/api/reservation.api';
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
    error: queueError,
    isLoading: queueLoading,
  } = useQuery({
    queryKey: ['queue', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchReservationStatus(queueId ?? '', signal),
    enabled: !!queueId, // Only run this query when queueId is available
  });

  const {
    data: avgWaitingTime,
    error: avgWaitingTimeError,
    isLoading: avgWaitingTimeLoading,
  } = useQuery({
    queryKey: ['avgWaitTime', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchAvgWaitingTime(queue?.queueId ?? '', signal),
    refetchInterval: 10000, // Refetch every 10 seconds
    refetchIntervalInBackground: true,
    enabled: !!queue?.queueId, // Only run this query when queue.queueId is available
  });

  if (queueLoading || avgWaitingTimeLoading) {
    return (
      <CenteredContainer>
        <h1 className='text-2xl font-semibold uppercase'>Loading...</h1>
      </CenteredContainer>
    );
  }

  if (queueError || avgWaitingTimeError) {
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

  const formatEstWaitTime = (waitTime?: number) => {
    return (
      <div className='flex flex-col items-center pt-4 text-sm'>
        <div>Estimated wait: {waitTime ? `${Math.round(waitTime)} mins` : 'Calculating...'}</div>
      </div>
    );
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
          {formatEstWaitTime(avgWaitingTime)}
          {formatDateTime(queue?.createdAt)}
          <CancelReservationButton queue={queue} />
        </CenteredContainer>
      )}
    </>
  );
};

export default ReservationStatusPage;
