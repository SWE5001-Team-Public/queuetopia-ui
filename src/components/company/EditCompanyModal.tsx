import { editCompany } from '@/actions/company.action';
import { useAccountStore, useCompanyStore } from '@/store';
import { Company, EditCompany } from '@/types/Company';
import React, { useRef } from 'react';
import toast from 'react-hot-toast';
import { FaPencil } from 'react-icons/fa6';

interface EditCompanyModalProps {
  company: Company;
}

const EditCompanyModal: React.FC<EditCompanyModalProps> = ({ company }) => {
  const user = useAccountStore((state) => state.user);

  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: EditCompany = {
    id: company.id,
    name: '',
    uen: '',
    email: '',
  };
  const [formData, setFormData] = React.useState<EditCompany>(defaultFormData);
  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const openModal = () => {
    modalRef.current?.showModal();
    setFormData({
      id: company.id,
      name: company.name,
      uen: company.uen,
      email: company.email,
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

  const handleUpdateCompany = async (company: EditCompany) => {
    await toast.promise(editCompany(company, user?.id ?? ''), {
      loading: 'Updating company...',
      success: 'Company updated successfully',
      error:
        useCompanyStore.getState().error ?? 'An unexpected error has occured. Please try again.',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    await handleUpdateCompany(formData);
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
              <h2 className='text-center text-lg font-bold uppercase'>Edit Company</h2>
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

export default EditCompanyModal;
