import axios, { HttpStatusCode } from 'axios';
import { useQueueStore } from '@/store';
import { GET_QUEUES_URL } from '@/endpoints';

export const getQueues = async (storeId: string) => {
  const setIsLoading = useQueueStore.getState().setIsLoading;
  const setQueues = useQueueStore.getState().setQueues;
  const setError = useQueueStore.getState().setError;

  try {
    setIsLoading(true);
    setQueues([]);
    setError(null);

    const response = await axios.get(GET_QUEUES_URL + `/${storeId}`);

    if (response.status === HttpStatusCode.Ok) {
      setQueues([...response.data]);
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setQueues([]);
    setIsLoading(false);

    if (axios.isAxiosError(error)) {
      if (error.response?.status === HttpStatusCode.NotFound) {
        return true;
      }

      console.error('Fail to retrieve store queues:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Retrieve store queues request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};
