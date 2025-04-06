import { useQueueStore } from '@/store';
import React from 'react';
import { isEmpty } from 'lodash';
import Loader from '../Loader';
import { useQuery } from '@tanstack/react-query';
import { fetchWaitlist } from '@/api/reservation.api';
import { Reservation } from '@/types/Reservation';
import { fetchStore } from '@/api/store.api';
import CallButton from './CallButton';
import MissButton from './MissButton';
import SeatButton from './SeatButton';
import dayjs from 'dayjs';

const formatQueueNumber = (alias?: string, queueNo?: number): string => {
  if (!queueNo) return '';
  return alias ? `${alias}-${queueNo}` : `${queueNo}`;
};

const formatDateTime = (dateString?: string | null) => {
  if (!dateString) return null;

  return dayjs(dateString).format('DD/MM/YYYY hh:mm A');
};

const showEmptyTable = () => {
  return (
    <div className='flex h-36 items-center justify-center'>
      <p className='font-semibold text-gray-500'>No reservations found</p>
    </div>
  );
};

const generateTable = (headers: string[], reservations: Reservation[], alias: string) => {
  return (
    <div className='overflow-x-auto'>
      <table className='table'>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {reservations.map((reservation) => {
            return (
              <tr key={reservation.id}>
                <th className='min-w-24'>{formatQueueNumber(alias, reservation.queueNo)}</th>
                <td>
                  <div className='flex space-x-2'>
                    <CallButton reservation={reservation} />
                    <MissButton reservation={reservation} />
                    <SeatButton reservation={reservation} />
                  </div>
                </td>
                <td className='min-w-24'>{reservation.status}</td>
                <td className='min-w-24'>{reservation.name}</td>
                <td className='min-w-24'>{reservation.pax}</td>
                <td className='min-w-36'>+65 {reservation.mobileNo}</td>
                <td className='min-w-48'>{formatDateTime(reservation?.calledAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

interface ReservationTableProps {
  storeId: string;
  queueId: string;
}

const ReservationTable: React.FC<ReservationTableProps> = ({ storeId, queueId }) => {
  const defaultStatuses = ['Waiting', 'Called', 'Missed'];
  const { data: store } = useQuery({
    queryKey: ['store', storeId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchStore(storeId ?? '', signal),
    enabled: !!storeId,
  });
  const { data: reservations } = useQuery({
    queryKey: ['reservations', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchWaitlist(queueId, defaultStatuses, signal),
    enabled: !!queueId,
  });

  const headers = ['#', '', 'Status', 'Name', 'Pax', 'Contact', 'Called At'];

  if (useQueueStore.getState().isLoading) {
    return <Loader />;
  } else if (reservations?.length === 0 || isEmpty(reservations)) {
    return showEmptyTable();
  }

  return generateTable(headers, reservations ?? [], store?.alias ?? '');
};

export default ReservationTable;
