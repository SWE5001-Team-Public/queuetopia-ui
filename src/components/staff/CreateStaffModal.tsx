import { createStaff } from '@/api/account.api';
import { CreateStaffRequest } from '@/types/Account';
import { useMutation } from '@tanstack/react-query';
import React, { useRef } from 'react';
import toast from 'react-hot-toast';
import { FaPlus } from 'react-icons/fa6';

interface CreateStaffModalProps {
  displayId: string;
}

const CreateStaffModal: React.FC<CreateStaffModalProps> = ({ displayId }) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: CreateStaffRequest = {
    firstName: '',
    lastName: '',
    email: '',
    cId: 0,
  };
  const [formData, setFormData] = React.useState<CreateStaffRequest>(defaultFormData);
  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const createStaffMutation = useMutation({
    mutationFn: (staff: CreateStaffRequest) => createStaff(staff, new AbortController().signal),
  });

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

  const handleCreateStaff = async (staff: CreateStaffRequest) => {
    await toast.promise(
      createStaffMutation.mutateAsync({ ...staff, cId: parseInt(displayId.substring(1)) }),
      {
        loading: 'Creating staff...',
        success: 'Successfully created new staff account!',
        error: 'Failed to create staff account. Please try again.',
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    await handleCreateStaff(formData);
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
        Add Staff
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='w-full max-w-md rounded-lg p-6'>
              <h2 className='text-center text-lg font-bold uppercase'>Add Staff</h2>
              <form
                className='mt-4'
                onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>First Name</legend>
                  <input
                    type='text'
                    className='input validator w-full'
                    placeholder='John'
                    value={formData.firstName}
                    onChange={(e) => onInputChange(e, 'firstName')}
                    pattern='^.+$'
                    required
                  />
                  <div className='validator-hint hidden'>First name is required</div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Last Name</legend>
                  <input
                    type='text'
                    className='input validator w-full'
                    placeholder='Doe'
                    value={formData.lastName}
                    onChange={(e) => onInputChange(e, 'lastName')}
                    pattern='^.+$'
                    required
                  />
                  <div className='validator-hint hidden'>Last name is required</div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Email</legend>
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

export default CreateStaffModal;
