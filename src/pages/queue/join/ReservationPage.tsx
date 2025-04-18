import { fetchQueueDetails } from '@/api/queue.api';
import { createReservation, fetchWaitlistCount } from '@/api/reservation.api';
import { Queue } from '@/types/Queue';
import { CreateReservationFormData } from '@/types/Reservation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import React from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';

const CenteredContainer = ({ children }: { children: React.ReactNode }) => (
  <div className='flex max-h-screen min-h-screen flex-col place-content-center items-center gap-4'>
    {children}
  </div>
);

const disableReservation = (queue: Queue | undefined, paxInQueue: number) => {
  if (!queue || isEmpty(queue) || queue?.status !== 'Open') {
    return true;
  }

  if (queue?.capacity > 0) {
    if (paxInQueue >= queue?.capacity) {
      return true;
    }
  }

  return false;
};

const ReservationPage = () => {
  const defaultFormData: CreateReservationFormData = {
    name: '',
    mobileNo: '',
    pax: 2,
    storeId: '',
    queueId: '',
  };
  const [formData, setFormData] = React.useState<CreateReservationFormData>(defaultFormData);

  const { queueId } = useParams();
  const navigate = useNavigate();

  const clearFormData = () => {
    setFormData(defaultFormData);
  };

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    key: string
  ) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const createReservationMutation = useMutation({
    mutationFn: (reservation: CreateReservationFormData) =>
      createReservation(reservation, new AbortController().signal),
    onSuccess: (response) => {
      clearFormData();
      navigate(`/queue/status/${response.id}`);
    },
  });

  const { data: reservationsCount } = useQuery({
    queryKey: ['reservations', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchWaitlistCount(queueId ?? '', signal),
    enabled: !!queueId,
  });

  const handleJoinQueue = async (reservation: CreateReservationFormData) => {
    await toast.promise(
      createReservationMutation.mutateAsync({
        ...reservation,
        storeId: data?.store?.id ?? '',
        queueId: queueId ?? '',
      }),
      {
        loading: 'Joining the queue...',
        success: 'Successfully joined the queue!',
        error: 'Failed to join the queue. Please try again.',
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await handleJoinQueue(formData);
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ['queue', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchQueueDetails(queueId ?? '', signal),
    enabled: !!queueId,
    refetchInterval: 1000,
  });

  if (isLoading) {
    return (
      <CenteredContainer>
        <h1 className='text-2xl font-semibold uppercase'>Loading...</h1>
      </CenteredContainer>
    );
  }

  if (error) {
    return (
      <CenteredContainer>
        <h1 className='text-2xl font-semibold uppercase'>Error</h1>
      </CenteredContainer>
    );
  }

  const isReservationDisabled = disableReservation(data?.queue, reservationsCount ?? 0);

  return (
    <>
      {queueId && (
        <CenteredContainer>
          <div className='flex max-w-[90%] min-w-[90%] items-center justify-center'>
            <div className='w-full rounded-lg p-6'>
              {isReservationDisabled && (
                <div
                  role='alert'
                  className='alert alert-error mb-10'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 shrink-0 stroke-current'
                    fill='none'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d='M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                  <span>Queue is currently closed</span>
                </div>
              )}
              <h2 className='text-center font-bold capitalize'>
                Join Queue: {data?.store?.name ?? 'Store'}
              </h2>
              <form
                className='mt-4'
                onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Your Name</legend>
                  <input
                    type='text'
                    className='input w-full'
                    placeholder='John Doe'
                    value={formData.name}
                    onChange={(e) => onInputChange(e, 'name')}
                    pattern='^.+$'
                    required
                  />
                  <div className='validator-hint hidden'>Name cannot be empty</div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Mobile No.</legend>
                  <label className='input validator'>
                    +65 {''}
                    <input
                      type='text'
                      inputMode='numeric'
                      className='grow'
                      placeholder='98765432'
                      value={formData.mobileNo}
                      onChange={(e) => onInputChange(e, 'mobileNo')}
                      pattern='^(?:[89]\d{7})$'
                      maxLength={8}
                      required
                    />
                  </label>
                  <div className='validator-hint hidden'>
                    Enter a valid mobile number (e.g. 98765432)
                  </div>
                </fieldset>

                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Number of Pax</legend>
                  <input
                    type='number'
                    className='input validator w-full'
                    min={1}
                    max={10}
                    value={formData.pax}
                    onChange={(e) => onInputChange(e, 'pax')}
                    required
                  />
                  <div className='validator-hint hidden'>
                    Number of pax must be between 1 and 10
                  </div>
                </fieldset>

                <button
                  type='submit'
                  className='btn btn-primary mt-4 w-full'
                  disabled={isReservationDisabled}
                >
                  Reserve
                </button>
              </form>
            </div>
          </div>
        </CenteredContainer>
      )}
    </>
  );
};

export default ReservationPage;
