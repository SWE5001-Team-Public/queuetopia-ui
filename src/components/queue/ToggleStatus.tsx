import { toggleQueueActiveStatus, toggleQueueStatus } from '@/actions/queue.action';
import { Queue } from '@/types/Queue';
import { cn } from '@/utils/cn';
import { isEmpty } from 'lodash';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';

interface ToggleStatusProps {
  type: 'status' | 'deactivated';
  queue: Queue;
}

const ToggleStatus = ({ type, queue }: ToggleStatusProps) => {
  const [checked, setChecked] = React.useState<boolean>(false);

  useEffect(() => {
    if (type === 'status') {
      setChecked(queue.status === 'Open');
    }
    if (type === 'deactivated') {
      setChecked(queue.deactivated);
    }
  }, [queue]);

  const onStatusChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isEmpty(queue)) {
      setChecked(e.target.checked);

      await toast.promise(
        toggleQueueStatus({
          id: queue.id,
          status: e.target.checked ? 'Open' : 'Closed',
        }),
        {
          loading: 'Updating store queue open status...',
          success: `Store queue set to "${e.target.checked ? 'Open' : 'Closed'}"`,
          error: () => {
            setChecked(!e.target.checked);
            return 'An error has occurred...';
          },
        }
      );
    }
  };

  const onActiveStatusChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isEmpty(queue)) {
      setChecked(e.target.checked);

      await toast.promise(
        toggleQueueActiveStatus({
          id: queue.id,
          deactivated: e.target.checked,
        }),
        {
          loading: 'Updating store queue active status...',
          success: `Store queue ${e.target.checked ? 'deactivated' : 'activated'}`,
          error: () => {
            setChecked(!e.target.checked);
            return 'An error has occurred...';
          },
        }
      );
    }
  };

  const handleOnChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === 'status') {
      await onStatusChange(e);
    }
    if (type === 'deactivated') {
      return onActiveStatusChange(e);
    }
  };

  return (
    <div className='flex flex-row items-center justify-center gap-2'>
      <input
        id={type}
        type='checkbox'
        className={cn('toggle', type === 'status' ? 'toggle-success' : 'toggle-error')}
        checked={checked}
        onChange={handleOnChange}
      />
    </div>
  );
};

export default ToggleStatus;
