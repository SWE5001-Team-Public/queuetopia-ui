import { fetchQueueDetails } from '@/api/queue.api';
import { generateQueueUrl } from '@/helper/queue.helper';
import { useQuery } from '@tanstack/react-query';
import QRCode from 'react-qr-code';
import { useParams } from 'react-router-dom';

const CenteredContainer = ({ children }: { children: React.ReactNode }) => (
  <div className='flex max-h-screen min-h-screen flex-col place-content-center items-center gap-4'>
    {children}
  </div>
);

const QueueQR = () => {
  const { queueId } = useParams();

  const { data, error, isLoading } = useQuery({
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
          <h1 className='text-2xl font-semibold uppercase lg:text-4xl'>
            {data?.store?.name ?? 'Store'}
          </h1>
          <QRCode
            size={256}
            className='h-auto w-1/2 max-w-1/2 lg:w-1/4 lg:max-w-1/4'
            value={generateQueueUrl(queueId)}
            viewBox={`0 0 256 256`}
          />
          <p className='lg:text-2xl'>Scan to join the queue</p>
        </CenteredContainer>
      )}
    </>
  );
};

export default QueueQR;
