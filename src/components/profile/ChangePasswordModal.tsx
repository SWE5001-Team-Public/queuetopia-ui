import React, { useRef } from 'react';
import { FaKey } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { ChangePasswordRequest, Staff } from '@/types/Account';
import { changePassword } from '@/api/account.api';
import { useMutation } from '@tanstack/react-query';

interface ChangePasswordModalProps {
  user: Staff;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ user }) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: ChangePasswordRequest = {
    email: user.email ?? '',
    oldPassword: '',
    newPassword: '',
  };
  const [formData, setFormData] = React.useState<ChangePasswordRequest>(defaultFormData);
  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const openModal = () => {
    modalRef.current?.showModal();
    setFormData({
      email: user.email ?? '',
      oldPassword: '',
      newPassword: '',
    });
  };

  const closeModal = () => {
    clearFormData();
    modalRef.current?.close();
  };

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    key: string
  ) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const changePasswordMutation = useMutation({
    mutationFn: (req: ChangePasswordRequest) => changePassword(req, new AbortController().signal),
  });

  const handleEditStoreQueue = async (req: ChangePasswordRequest) => {
    await toast.promise(changePasswordMutation.mutateAsync(req), {
      loading: 'Updating password...',
      success: 'Password updated successfully',
      error: 'Failed to update password',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    await handleEditStoreQueue(formData);
    closeModal();
    form.reset();
  };

  return (
    <>
      <button
        className='btn btn-sm btn-primary btn-outline gap-4 uppercase'
        onClick={openModal}
      >
        <FaKey />
        Change Password
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='w-full max-w-md rounded-lg p-6'>
              <h2 className='text-center text-lg font-bold uppercase'>Change Password</h2>
              <form
                className='mt-4'
                onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Current Password</legend>
                  <input
                    type='password'
                    placeholder='••••••••'
                    className='input w-full'
                    value={formData.oldPassword}
                    onChange={(e) => onInputChange(e, 'oldPassword')}
                    required
                  />
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>New Password</legend>
                  <input
                    type='password'
                    placeholder='••••••••'
                    minLength={8}
                    pattern='(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}'
                    title='Must be more than 8 characters, including number, lowercase letter, uppercase letter'
                    className='input validator w-full'
                    value={formData.newPassword}
                    onChange={(e) => onInputChange(e, 'newPassword')}
                    required
                  />
                  <div className='validator-hint hidden'>
                    Must be more than 8 characters, including
                    <br />
                    At least one number
                    <br />
                    At least one lowercase letter
                    <br />
                    At least one uppercase letter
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

export default ChangePasswordModal;
