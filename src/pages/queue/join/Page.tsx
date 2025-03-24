import { fetchQueueDetails } from '@/api/queue.api';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

const CenteredContainer = ({ children }: { children: React.ReactNode }) => (
  <div className='flex max-h-screen min-h-screen flex-col place-content-center items-center gap-4'>
    {children}
  </div>
);

const JoinQueue = () => {
  const { queueId } = useParams();

  const {
    data: store,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['queue', queueId],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchQueueDetails(queueId ?? '', signal),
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

  return (
    <>
      {queueId && (
        <CenteredContainer>
          <div className='flex max-w-[90%] min-w-[90%] items-center justify-center'>
            <div className='w-full rounded-lg p-6'>
              <h2 className='text-center font-bold capitalize'>
                Join Queue: {store?.name ?? 'Store'}
              </h2>
              <form
                className='mt-4'
                // onSubmit={handleSubmit}
              >
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend required'>Your Name</legend>
                  <input
                    type='text'
                    className='input w-full'
                    placeholder='John Doe'
                    // value={formData.name}
                    // onChange={(e) => onInputChange(e, 'name')}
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
                      // value={formData.mobile}
                      // onChange={(e) => onInputChange(e, 'mobile')}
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
                    // value={formData.pax}
                    // onChange={(e) => onInputChange(e, 'pax')}
                    required
                  />
                  <div className='validator-hint hidden'>
                    Number of pax must be between 1 and 10
                  </div>
                </fieldset>

                <button
                  type='submit'
                  className='btn btn-primary mt-4 w-full'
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

export default JoinQueue;
