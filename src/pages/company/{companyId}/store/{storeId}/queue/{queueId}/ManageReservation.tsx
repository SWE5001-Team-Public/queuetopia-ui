import { Drawer } from '@/components/Drawer';
import { useParams } from 'react-router-dom';
import ReservationTable from '@/components/reservation/ReservationTable';
import { useQuery } from '@tanstack/react-query';
import { fetchCompany } from '@/api/company.api';
import { fetchStore } from '@/api/store.api';

const ReservationCard = () => {
  const { companyId, storeId, queueId } = useParams();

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

  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='mt-4 flex w-full flex-row justify-between'>
        <h2 className='ml-4 text-lg font-semibold'>
          Reservations | {`${company?.name ?? 'Company'} ${store?.alias ?? ''}`}
        </h2>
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
