import { fetchAvgWaitingTime, fetchReservationStatus } from '@/api/reservation.api';
import CancelReservationButton from '@/components/reservation/CancelReservationButton';
import { useAnimatedEllipsis } from '@/hooks/useAnimatedEllipsis';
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
  const ellipsis = useAnimatedEllipsis();

  const {
    data: reservation,
    error: reservationError,
    isLoading: reservationLoading,
  } = useQuery({
    queryKey: ['queue', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchReservationStatus(queueId ?? '', signal),
    refetchInterval: 1000, // Refetch every second
    refetchIntervalInBackground: true,
    enabled: !!queueId, // Only run this query when queueId is available
  });

  const {
    data: avgWaitingTime,
    error: avgWaitingTimeError,
    isLoading: avgWaitingTimeLoading,
  } = useQuery({
    queryKey: ['avgWaitTime', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchAvgWaitingTime(reservation?.queueId ?? '', signal),
    refetchInterval: 10000, // Refetch every 10 seconds
    refetchIntervalInBackground: true,
    enabled: !!reservation?.queueId, // Only run this query when reservation.queueId is available
  });

  if (reservationLoading || avgWaitingTimeLoading) {
    return (
      <CenteredContainer>
        <h1 className='text-2xl font-semibold uppercase'>Loading...</h1>
      </CenteredContainer>
    );
  }

  if (reservationError || avgWaitingTimeError) {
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

  const generateStatusBadge = (status: string) => {
    const statusMap: Record<string, string> = {
      Waiting: 'badge-info',
      Called: 'badge-success',
      Missed: 'badge-warning',
      Seated: 'badge-success',
      Cancelled: 'badge-error',
    };
    const statusClass = statusMap[status] || 'badge-neutral';
    return <div className={`badge badge-soft ${statusClass} uppercase`}>{status}</div>;
  };

  return (
    <>
      {queueId && (
        <CenteredContainer>
          <h1 className='text-2xl font-semibold uppercase lg:text-4xl'>
            {reservation?.storeName ?? 'Store'}
          </h1>
          <div className='flex flex-col items-center pt-4'>
            <div className='font-semibold'>
              {generateStatusBadge(reservation?.status ?? 'Unknown')}
            </div>
            <div className='pt-4 text-5xl font-semibold'>
              {formatQueueNumber(reservation?.alias, reservation?.queueNo)}
            </div>
          </div>
          <div className='flex flex-col items-center justify-center text-sm font-semibold'>
            <div>
              Est. Wait:{' '}
              {avgWaitingTime ? `${Math.round(avgWaitingTime)} mins` : `Calculating${ellipsis}`}
            </div>
          </div>
          <div>Pax: {reservation?.pax}</div>
          {formatDateTime(reservation?.createdAt)}
          <CancelReservationButton queue={reservation} />
        </CenteredContainer>
      )}
    </>
  );
};

export default ReservationStatusPage;
