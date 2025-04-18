import { Drawer } from '@/components/Drawer';
import { useParams } from 'react-router-dom';
import ReservationTable from '@/components/reservation/ReservationTable';
import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCompany } from '@/api/company.api';
import { fetchStore } from '@/api/store.api';
import { RiResetLeftFill } from 'react-icons/ri';
import { fetchAvgWaitingTimeByQId, fetchConfigStatus, fetchWaitlist } from '@/api/reservation.api';
import { queryClient } from '@/api/client';
import toast from 'react-hot-toast';
import { useReservationStore } from '@/store';
import { useAnimatedEllipsis } from '@/hooks/useAnimatedEllipsis';

const ReservationCard = () => {
  const { companyId, storeId, queueId } = useParams();
  const status = useReservationStore((state) => state.status);
  const setStatus = useReservationStore((state) => state.setStatus);
  const resetStatus = useReservationStore((state) => state.reset);
  const ellipsis = useAnimatedEllipsis();

  const { data: company } = useQuery({
    queryKey: ['company', companyId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchCompany(companyId ?? '', signal),
    enabled: !!companyId,
  });

  const { data: store } = useQuery({
    queryKey: ['store', storeId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchStore(storeId ?? '', signal),
    enabled: !!storeId,
  });

  const { data: config } = useQuery({
    queryKey: ['configReservationStatus', 'default'],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchConfigStatus(signal),
    enabled: !!storeId,
  });

  const { data: avgWaitingTime } = useQuery({
    queryKey: ['avgWaitTime', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchAvgWaitingTimeByQId(queueId ?? '', signal),
    refetchInterval: 10000,
    refetchIntervalInBackground: true,
    enabled: !!queueId,
  });

  const fetchWaitlistByFilterMutation = useMutation({
    mutationFn: ({ status, signal }: { status: string[]; signal: AbortSignal }) =>
      fetchWaitlist(queueId ?? '', status, signal),
    onSuccess: (data) => {
      queryClient.setQueryData(['reservations', queueId], data);
    },
    onError: () => {
      toast.error('Error fetching waitlist');
    },
  });

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    const newStatus = e.target.value;
    setStatus(newStatus);

    // Call the mutation when status changes
    if (newStatus !== 'Status') {
      fetchWaitlistByFilterMutation.mutate({
        status: [newStatus],
        signal: new AbortController().signal,
      });
    } else {
      // If reset to default "Status", invalidate to get all reservations
      queryClient.invalidateQueries({
        queryKey: ['reservations'],
      });
      resetStatus();
    }
  };

  const handleResetStatus = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    queryClient.invalidateQueries({
      queryKey: ['reservations'],
    });
    resetStatus();
  };

  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='mt-4 flex w-full flex-row justify-between'>
        <h2 className='ml-4 text-lg font-semibold'>
          {`${company?.name ?? 'Company'} ${store?.alias ?? ''}`} | Reservations
        </h2>
        <div className='flex flex-col items-center justify-center text-sm font-semibold'>
          <div>
            Est. Wait:{' '}
            {avgWaitingTime ? `${Math.round(avgWaitingTime)} mins` : `Calculating${ellipsis}`}
          </div>
        </div>
        <div className='mr-4'>
          <div className='dropdown dropdown-end'>
            <select
              className='select select-neutral'
              value={status}
              onChange={handleStatusChange}
            >
              <option
                disabled={true}
                value='Status'
              >
                Filter by status
              </option>
              {config?.map((status) => (
                <option
                  key={status.key}
                  value={status.value}
                >
                  {status.value}
                </option>
              ))}
            </select>
          </div>
          <button
            className='btn btn-square btn-neutral ml-2'
            onClick={handleResetStatus}
          >
            <RiResetLeftFill size={20} />
          </button>
        </div>
      </div>

      <div className='mt-4 w-full px-2'>
        <div className='mx-2'>
          <ReservationTable
            storeId={storeId ?? ''}
            queueId={queueId ?? ''}
          />
        </div>
      </div>
    </div>
  );
};

const ManageReservation = () => {
  return <Drawer content={ReservationCard()} />;
};

export default ManageReservation;
