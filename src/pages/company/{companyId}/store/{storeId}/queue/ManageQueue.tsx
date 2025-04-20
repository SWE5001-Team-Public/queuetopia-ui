import { Drawer } from '@/components/Drawer';
import { useCompanyStore, useStoreStore } from '@/store';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import QueueTable from '@/components/queue/QueueTable';
import { getStore } from '@/actions/store.action';
import CreateQueueModal from '@/components/queue/CreateQueueModal';

const QueueCard = () => {
  const { storeId } = useParams();
  const company = useCompanyStore((state) => state.company);
  const store = useStoreStore((state) => state.store);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStore() {
      if (storeId) {
        await getStore(storeId, controller.signal);
      }
    }

    fetchStore();

    return () => {
      controller.abort();
    };
  }, [storeId]);

  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='mt-4 flex w-full flex-row justify-between'>
        <h2 className='ml-4 text-lg font-semibold'>
          {`${company?.name ?? 'Company'} • ${store?.name ?? ''}`}
        </h2>
        <div className='mr-4'>
          <CreateQueueModal />
        </div>
      </div>

      <div className='mt-4 w-full px-2'>
        <div className='mx-2'>
          <QueueTable />
        </div>
      </div>
    </div>
  );
};

const ManageQueues = () => {
  return <Drawer content={QueueCard()} />;
};

export default ManageQueues;
