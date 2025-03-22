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

  const generateUrl = (queueId: string) => {
    const host = `${window.location.protocol}//${window.location.host}`;
    return `${host}/join-queue/${queueId}`;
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
              <h2 className='text-center text-lg font-bold uppercase'>Join Queue QR</h2>
              <div className='flex items-center justify-center'>
                <QRCode
                  size={256}
                  style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                  value={generateUrl(queueId)}
                  viewBox={`0 0 256 256`}
                />
              </div>
              <div className='flex items-center justify-center'>
                <p className='text-center text-sm font-semibold'>
                  Customers can use this QR code to join the queue
                </p>
              </div>
              <div className='flex items-center justify-center'>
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
