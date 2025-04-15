import { useConfigStore } from '@/store';
import { editQueueDetails } from '@/actions/queue.action';
import React, { useRef } from 'react';
import { FaPencil } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { EditStoreQueueDetails, Queue } from '@/types/Queue';

interface EditQueueModalProps {
  queue: Queue;
}

const EditQueueModal: React.FC<EditQueueModalProps> = ({ queue }) => {
  const queueTypes = useConfigStore((state) => state.queueTypes);

  const modalRef = useRef<HTMLDialogElement | null>(null);

  const defaultFormData: EditStoreQueueDetails = {
    id: queue.id,
    queueType: queue.queueType,
    description: queue.description ?? '',
    capacity: queue.capacity,
    waitingTime: queue.waitingTime,
    storeId: queue.storeId,
  };
  const [formData, setFormData] = React.useState<EditStoreQueueDetails>(defaultFormData);
  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const openModal = () => {
    modalRef.current?.showModal();
    setFormData({
      id: queue.id,
      queueType: queue.queueType,
      description: queue.description ?? '',
      capacity: queue.capacity,
      waitingTime: queue.waitingTime,
      storeId: queue.storeId,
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

  const handleEditStoreQueue = async (queue: EditStoreQueueDetails) => {
    await toast.promise(editQueueDetails({ ...queue }), {
      loading: 'Updating store queue...',
      success: 'Store queue updated successfully',
      error: 'Queue type already exists for this store',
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
              <h2 className='text-center text-lg font-bold uppercase'>Edit Queue</h2>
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
                  <legend className='fieldset-legend required'>Capacity</legend>
                  <input
                    type='text'
                    className='input validator w-full'
                    value={formData.capacity}
                    onChange={(e) => onInputChange(e, 'capacity')}
                    pattern='^[0-9]+$'
                    required
                  />
                  <div className='validator-hint hidden'>
                    Enter valid capacity (e.g. 10, 50, 100)
                  </div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Waiting Time (mins)</legend>
                  <input
                    type='text'
                    className='input validator w-full'
                    value={formData.waitingTime}
                    onChange={(e) => onInputChange(e, 'waitingTime')}
                    pattern='^[0-9]+$'
                    required
                  />
                  <div className='validator-hint hidden'>
                    Enter valid waiting time in minutes (e.g. 10, 50, 100)
                  </div>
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

export default EditQueueModal;
