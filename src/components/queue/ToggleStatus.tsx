import { toggleQueueStatus } from '@/actions/queue.action';
import { Queue } from '@/types/Queue';
import { isEmpty } from 'lodash';
import React from 'react';
import toast from 'react-hot-toast';

interface ToggleStatusProps {
  type: 'status' | 'deactivated';
  queue: Queue;
}

const ToggleStatus = ({ type, queue }: ToggleStatusProps) => {
  const [checked, setChecked] = React.useState<boolean>(queue.status === 'Open');

  const onStatusChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isEmpty(queue)) {
      setChecked(event.target.checked);

      await toast.promise(
        toggleQueueStatus({
          id: queue.id,
          status: event.target.checked ? 'Open' : 'Closed',
          storeId: queue.storeId,
        }),
        {
          loading: 'Updating store queue...',
          success: `Store queue set to "${event.target.checked ? 'Open' : 'Closed'}"`,
          error: () => {
            setChecked(!event.target.checked);
            return 'An error has occurred...';
          },
        }
      );
    }
  };

  return (
    <div className='flex flex-row items-center gap-2'>
      <input
        id={type}
        type='checkbox'
        className='toggle toggle-success'
        checked={checked}
        onChange={onStatusChange}
      />
    </div>
  );
};

export default ToggleStatus;
