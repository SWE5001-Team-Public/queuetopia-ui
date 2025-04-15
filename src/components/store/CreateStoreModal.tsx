import { useCompanyStore, useStoreStore } from '@/store';
import { CreateStore } from '@/types/Store';
import React, { useRef } from 'react';
import { FaPlus } from 'react-icons/fa6';
import { createStore } from '@/actions/store.action';
import toast from 'react-hot-toast';

const CreateStoreModal: React.FC = () => {
  const company = useCompanyStore((state) => state.company);

  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: CreateStore = {
    name: '',
    alias: '',
    companyId: company?.id ?? '',
    cId: company?.cId ?? 0,
  };
  const [formData, setFormData] = React.useState<CreateStore>(defaultFormData);
  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const openModal = () => {
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    clearFormData();
    modalRef.current?.close();
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleCreateStore = async (store: CreateStore) => {
    await toast.promise(
      createStore({ ...store, companyId: company?.id ?? '', cId: company?.cId ?? 0 }),
      {
        loading: 'Creating store...',
        success: 'Store created successfully',
        error:
          useStoreStore.getState().error ?? 'An unexpected error has occured. Please try again.',
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    await handleCreateStore(formData);
    closeModal();
    form.reset();
  };

  return (
    <>
      <button
        className='btn btn-neutral'
        onClick={openModal}
      >
        <FaPlus size={16} />
        Add Store
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='w-full max-w-md rounded-lg p-6'>
              <h2 className='text-center text-lg font-bold uppercase'>Add Store</h2>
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
                  Create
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

export default CreateStoreModal;
