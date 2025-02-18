import { useAccountStore } from '@/store';
import { CreateCompany } from '@/types/Company';
import React, { useRef } from 'react';
import { FaPlus } from 'react-icons/fa6';
import { toastUnderConstruction } from '../utils';

const CreateStoreModal: React.FC = () => {
  const user = useAccountStore((state) => state.user);

  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: CreateCompany = {
    name: '',
    uen: '',
    email: '',
    userId: user?.id ?? '',
  };
  const [formData, setFormData] = React.useState<CreateCompany>(defaultFormData);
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

  // const handleCreateStore = async (company: CreateCompany) => {
  //   const result = await createCompany(company);

  //   if (result) {
  //     toast.success('Company added successfully');
  //   } else {
  //     toast.error(
  //       useCompanyStore.getState().error ?? 'An unexpected error has occured. Please try again.'
  //     );
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toastUnderConstruction();
    // handleCreateStore(formData);
    closeModal();
    e.currentTarget.reset();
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
                  <legend className='fieldset-legend'>Store Name</legend>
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
                    value={formData.uen}
                    onChange={(e) => onInputChange(e, 'uen')}
                  />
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
