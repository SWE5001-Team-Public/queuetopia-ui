import { createCompany } from '@/actions/company.action';
import { useAccountStore, useCompanyStore } from '@/store';
import { CreateCompany } from '@/types/Company';
import React, { useRef } from 'react';
import toast from 'react-hot-toast';
import { FaPlus } from 'react-icons/fa6';

const CreateCompanyModal: React.FC = () => {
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

  const handleCreateCompany = async (company: CreateCompany) => {
    await toast.promise(createCompany(company), {
      loading: 'Creating company...',
      success: 'Company created successfully',
      error:
        useCompanyStore.getState().error ?? 'An unexpected error has occured. Please try again.',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    await handleCreateCompany(formData);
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
        Add Company
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='w-full max-w-md rounded-lg p-6'>
              <h2 className='text-center text-lg font-bold uppercase'>Add Company</h2>
              <form
                className='mt-4'
                onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Company Name</legend>
                  <input
                    type='text'
                    className='input w-full'
                    placeholder='Unicorn Inc.'
                    value={formData.name}
                    onChange={(e) => onInputChange(e, 'name')}
                    pattern='^.+$'
                    required
                  />
                  <div className='validator-hint hidden'>Company name cannot be empty</div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>UEN</legend>
                  <input
                    type='text'
                    className='input validator w-full'
                    placeholder='12345678X'
                    value={formData.uen}
                    onChange={(e) => onInputChange(e, 'uen')}
                    pattern='^(?:\d{8}[A-Z]|\d{9}[A-Z]|T\d{8}[A-Z])$'
                    required
                  />
                  <div className='validator-hint hidden'>
                    Enter valid UEN (e.g. 12345678X, 123456789X, T12345678X)
                  </div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Email Address</legend>
                  <input
                    type='email'
                    className='input validator w-full'
                    placeholder='abc@xyz.com'
                    value={formData.email}
                    onChange={(e) => onInputChange(e, 'email')}
                    required
                  />
                  <div className='validator-hint hidden'>
                    Enter valid email address (e.g. abc@xyz.com)
                  </div>
                </fieldset>

                <button
                  type='submit'
                  className='btn btn-neutral mt-4 w-full'
                >
                  Register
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

export default CreateCompanyModal;
