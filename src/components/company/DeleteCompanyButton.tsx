import React from 'react';
import toast from 'react-hot-toast';
import { useCompanyStore } from '@/store';
import { FaRegTrashCan } from 'react-icons/fa6';
import { deactivateCompany } from '@/actions/company.action';

interface DeleteCompanyButtonProps {
  id: string;
  userId: string;
}

const DeleteCompanyButton: React.FC<DeleteCompanyButtonProps> = ({ id, userId }) => {
  const handleDeactivateCompany = async () => {
    const confirmed = window.confirm('Are you sure you want to deactivate this company?');
    if (!confirmed) {
      return;
    }

    await toast.promise(deactivateCompany(id, userId), {
      loading: 'Deactivating company...',
      success: 'Company deactivated successfully',
      error:
        useCompanyStore.getState().error ?? 'An unexpected error has occured. Please try again.',
    });
  };

  return (
    <button
      className='btn btn-sm btn-error btn-outline'
      onClick={handleDeactivateCompany}
    >
      <FaRegTrashCan />
    </button>
  );
};

export default DeleteCompanyButton;
