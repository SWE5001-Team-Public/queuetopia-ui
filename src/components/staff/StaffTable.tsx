import React from 'react';
import { isEmpty } from 'lodash';
import Loader from '../Loader';
import { Staff } from '@/types/Account';
import { useQuery } from '@tanstack/react-query';
import { fetchStaffAccounts } from '@/api/account.api';
import ToggleStatus from './ToggleStatus';

const showEmptyTable = () => {
  return (
    <div className='flex h-36 items-center justify-center'>
      <p className='font-semibold text-gray-500'>No staff accounts</p>
    </div>
  );
};

const generateTable = (headers: string[], staffs: Staff[]) => {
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
          {staffs.map((staff, index) => {
            return (
              <tr key={staff.id}>
                <th>{index + 1}</th>
                <td className='min-w-36'>
                  {staff.firstName} {staff.lastName}
                </td>
                <td className='min-w-24'>{staff.email}</td>
                <td className='min-w-24'>
                  <ToggleStatus staff={staff} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const StaffTable: React.FC<{ displayId: string }> = ({ displayId }) => {
  const headers = ['#', 'Staff Name', 'Email', 'Active'];

  const {
    data: staffs,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['staffs', displayId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchStaffAccounts(displayId ?? '', signal),
    refetchInterval: 1000, // Refetch every second
    enabled: !!displayId,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isEmpty(staffs) || isError) {
    return showEmptyTable();
  }

  return generateTable(headers, staffs ?? []);
};

export default StaffTable;
