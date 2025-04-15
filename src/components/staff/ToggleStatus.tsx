import { toggleStaffActiveStatus } from '@/api/account.api';
import { Staff } from '@/types/Account';
import { cn } from '@/utils/cn';
import { isEmpty } from 'lodash';
import React from 'react';
import toast from 'react-hot-toast';

interface ToggleStatusProps {
  staff: Staff;
}

const ToggleStatus = ({ staff }: ToggleStatusProps) => {
  const onActiveStatusChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isEmpty(staff)) {
      await toast.promise(
        toggleStaffActiveStatus(
          {
            email: staff.email,
            deactivated: !staff.deactivated,
          },
          new AbortController().signal
        ),
        {
          loading: 'Updating staff active status...',
          success: `Staff ${e.target.checked ? 'activated' : 'deactivated'}`,
          error: 'An error has occurred...',
        }
      );
    }
  };

  return (
    <div className='flex flex-row items-center justify-start gap-2'>
      <input
        id={staff.id}
        type='checkbox'
        className={cn('toggle', !staff.deactivated ? 'toggle-success' : 'toggle-error')}
        checked={!staff.deactivated}
        onChange={onActiveStatusChange}
      />
    </div>
  );
};

export default ToggleStatus;
