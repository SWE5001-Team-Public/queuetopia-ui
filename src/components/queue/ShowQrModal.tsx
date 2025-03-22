import { generateQueueUrl } from '@/helper/queue.helper';
import React, { useRef } from 'react';
import { FaQrcode } from 'react-icons/fa6';
import QRCode from 'react-qr-code';

interface ShowQrModalProps {
  queueId: string;
}

const ShowQrModal: React.FC<ShowQrModalProps> = ({ queueId }) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const openModal = () => {
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    modalRef.current?.close();
  };

  return (
    <>
      <button
        className='btn btn-sm btn-neutral'
        onClick={openModal}
      >
        <FaQrcode />
      </button>

      <dialog
        ref={modalRef}
        className='modal'
      >
        <div className='modal-box'>
          <div className='flex items-center justify-center'>
            <div className='flex w-full max-w-md flex-col gap-4 rounded-lg p-6'>
              <div className='flex items-center justify-center'>
                <QRCode
                  size={256}
                  className='h-auto w-full max-w-full'
                  value={generateQueueUrl(queueId)}
                  viewBox={`0 0 256 256`}
                />
              </div>
              <div className='flex items-center justify-center'>
                <p className='text-center text-sm font-semibold'>
                  Customers can use this QR code to join the queue
                </p>
              </div>
              <div className='flex items-center justify-between'>
                <a
                  href={`/queue/${queueId}`}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn-primary'
                >
                  New Window
                </a>
                <button
                  className='btn btn-neutral'
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default ShowQrModal;
