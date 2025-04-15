import { useStoreStore } from '@/store';
import { EditStore, Store } from '@/types/Store';
import React, { useRef } from 'react';
import { FaPencil } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { editStore } from '@/actions/store.action';

interface EditStoreModalProps {
  store: Store;
  companyId: number;
}

const EditStoreModal: React.FC<EditStoreModalProps> = ({ store, companyId }) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: EditStore = {
    id: '',
    name: '',
    alias: '',
    cId: companyId,
  };
  const [formData, setFormData] = React.useState<EditStore>(defaultFormData);
  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const openModal = () => {
    modalRef.current?.showModal();
    setFormData({
      id: store.id,
      name: store.name,
      alias: store.alias,
      cId: companyId,
    });
  };

  const closeModal = () => {
    clearFormData();
    modalRef.current?.close();
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleEditStore = async (store: EditStore) => {
    await toast.promise(editStore(store), {
      loading: 'Updating store...',
      success: 'Store updated successfully',
      error: useStoreStore.getState().error ?? 'An unexpected error has occured. Please try again.',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    handleEditStore(formData);
    closeModal();
    form.reset();
  };

  return (
    <>
      <button
        className='btn btn-sm btn-primary btn-outline'
        onClick={openModal}
      >
        <FaPencil />
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='w-full max-w-md rounded-lg p-6'>
              <h2 className='text-center text-lg font-bold uppercase'>Edit Store</h2>
              <form
                className='mt-4'
                onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Store Name</legend>
                  <input
                    type='text'
                    className='input w-full'
                    placeholder='Changi Jewel Outlet'
                    value={formData.name}
                    onChange={(e) => onInputChange(e, 'name')}
                    pattern='^.+$'
                    required
                  />
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend'>Alias</legend>
                  <input
                    type='text'
                    className='input validator w-full'
                    placeholder='CJO'
                    value={formData.alias}
                    onChange={(e) => onInputChange(e, 'alias')}
                    pattern='^.{0,5}$'
                  />
                  <div className='validator-hint hidden'>Alias must be less than 5 characters</div>
                </fieldset>

                <button
                  type='submit'
                  className='btn btn-neutral mt-4 w-full'
                >
                  Edit
                </button>

                <button
                  type='reset'
                  className='btn btn-error btn-outline mt-4 w-full'
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default EditStoreModal;
