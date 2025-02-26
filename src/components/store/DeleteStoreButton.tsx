import React from 'react';
import toast from 'react-hot-toast';
import { useStoreStore } from '@/store';
import { FaRegTrashCan } from 'react-icons/fa6';
import { deactivateStore } from '@/actions/store.action';

interface DeleteStoreButtonProps {
  id: string;
  cId: number;
}

const DeleteStoreButton: React.FC<DeleteStoreButtonProps> = ({ id, cId }) => {
  const handleDeactivateStore = async () => {
    toast.promise(deactivateStore(id, cId), {
      loading: 'Deactivating store...',
      success: 'Store deactivated successfully',
      error: `Failed to deactivate store: ${useStoreStore.getState().error ?? 'An unexpected error has occured. Please try again.'}`,
    });
  };

  return (
    <button
      className='btn btn-sm btn-error btn-outline'
      onClick={handleDeactivateStore}
    >
      <FaRegTrashCan />
    </button>
  );
};

export default DeleteStoreButton;
