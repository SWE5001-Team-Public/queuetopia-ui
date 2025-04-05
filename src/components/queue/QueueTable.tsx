import { useCompanyStore, useQueueStore, useStoreStore } from '@/store';
import React, { useEffect } from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { Store } from '@/types/Store';
import { Queue } from '@/types/Queue';
import { getQueues } from '@/actions/queue.action';
import { isEmpty } from 'lodash';
import Loader from '../Loader';
import EditQueueModal from './EditQueueModal';
import ToggleStatus from './ToggleStatus';
import ShowQrModal from './ShowQrModal';

const showEmptyTable = () => {
  return (
    <div className='flex h-36 items-center justify-center'>
      <p className='font-semibold text-gray-500'>No queues created</p>
    </div>
  );
};

const generateTable = (
  headers: string[],
  queues: Queue[],
  store: Store | null,
  companyId: string
) => {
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
          {queues.map((queue, index) => {
            return (
              <tr key={queue.id}>
                <th>{index + 1}</th>
                <td className='min-w-36'>
                  <Link
                    to={
                      '/company/' +
                      companyId +
                      '/store/' +
                      store?.displayId +
                      '/queue/' +
                      queue?.displayId +
                      '/reservation/manage'
                    }
                    className='flex flex-row items-center gap-2'
                  >
                    {queue.queueType}{' '}
                    <div className='min-w-4'>
                      <FaArrowUpRightFromSquare
                        data-tooltip-id='tooltip'
                        data-tooltip-content='Manage Reservation'
                        data-tooltip-place='right'
                        size={14}
                      />
                    </div>
                  </Link>
                </td>
                <td className='min-w-16'>
                  <ToggleStatus
                    type='status'
                    queue={queue}
                  />
                </td>
                <td className='min-w-24'>{queue.capacity}</td>
                <td className='min-w-24'>{queue.waitingTime} mins</td>
                <td className='min-w-24'>{queue?.description}</td>
                <td className='min-w-24'>
                  <ToggleStatus
                    type='deactivated'
                    queue={queue}
                  />
                </td>
                <td>
                  <div className='flex space-x-2'>
                    <ShowQrModal queueId={queue.id} />
                    <EditQueueModal queue={queue} />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const QueueTable: React.FC = () => {
  const company = useCompanyStore((state) => state.company);
  const store = useStoreStore((state) => state.store);
  const queues = useQueueStore((state) => state.queues);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchQueues() {
      if (store?.id) {
        await getQueues(store.id, controller.signal);
      }
    }

    fetchQueues();

    return () => {
      controller.abort();
    };
  }, [store?.id]);

  const headers = [
    '#',
    'Queue Type',
    'Status',
    'Capacity',
    'Waiting Time',
    'Description',
    'Deactivated',
    'Actions',
  ];

  if (useQueueStore.getState().isLoading) {
    return <Loader />;
  } else if (queues.length === 0 || isEmpty(store)) {
    return showEmptyTable();
  }

  return generateTable(headers, queues, store, company?.displayId ?? '');
};

export default QueueTable;
