import { useConfigStore, useQueueStore, useStoreStore } from '@/store';
import { createQueue } from '@/actions/queue.action';
import React, { useRef } from 'react';
import { FaPlus } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { CreateStoreQueue } from '@/types/Queue';

const CreateQueueModal: React.FC = () => {
  const queueTypes = useConfigStore((state) => state.queueTypes);
  const store = useStoreStore((state) => state.store);
  const queues = useQueueStore((state) => state.queues);

  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: CreateStoreQueue = {
    queueType: '',
    description: '',
    storeId: '',
  };
  const [formData, setFormData] = React.useState<CreateStoreQueue>(defaultFormData);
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

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    key: string
  ) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleCreateStoreQueue = async (queue: CreateStoreQueue) => {
    await toast.promise(createQueue({ ...queue, storeId: store?.id ?? '' }), {
      loading: 'Creating store queue...',
      success: 'Store queue created successfully',
      error: 'Queue type already exists for this store',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    await handleCreateStoreQueue(formData);
    closeModal();
    form.reset();
  };

  return (
    <>
      <button
        className='btn btn-neutral'
        onClick={openModal}
        disabled={queues?.length >= 2}
      >
        <FaPlus size={16} />
        Add Queue
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='w-full max-w-md rounded-lg p-6'>
              <h2 className='text-center text-lg font-bold uppercase'>Add Queue</h2>
              <form
                className='mt-4'
                onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Queue Type</legend>
                  <select
                    value={formData.queueType}
                    onChange={(e) => onInputChange(e, 'queueType')}
                    className='select validator w-full'
                    required
                  >
                    <option
                      disabled
                      value=''
                    >
                      Select type
                    </option>
                    {queueTypes.map((type) => (
                      <option
                        key={type.key}
                        value={type.key}
                      >
                        {type.value}
                      </option>
                    ))}
                  </select>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend'>Description</legend>
                  <textarea
                    className='textarea w-full'
                    value={formData.description}
                    onChange={(e) => onInputChange(e, 'description')}
                    rows={4}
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

export default CreateQueueModal;
