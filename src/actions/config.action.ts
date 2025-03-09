import axios, { HttpStatusCode } from 'axios';
import { useConfigStore } from '@/store';
import { GET_CONFIG_QUEUE_STATUS, GET_CONFIG_QUEUE_TYPES } from '@/endpoints';

export const getQueueTypes = async (signal?: AbortSignal) => {
  const setIsLoading = useConfigStore.getState().setIsLoading;
  const setQueueTypes = useConfigStore.getState().setQueueTypes;
  const setError = useConfigStore.getState().setError;

  try {
    setIsLoading(true);
    setQueueTypes([]);
    setError(null);

    const response = await axios.get(GET_CONFIG_QUEUE_TYPES, { signal });

    if (response.status === HttpStatusCode.Ok) {
      setQueueTypes([...response.data]);
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setQueueTypes([]);
    setIsLoading(false);

    if (axios.isAxiosError(error)) {
      // Handle if the request is cancelled
      if (error.code === 'ERR_CANCELED') {
        return;
      }

      if (error.response?.status === HttpStatusCode.NotFound) {
        return true;
      }

      console.error('Fail to retrieve queue type config:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Retrieve queue type config request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const getQueueStatuses = async (signal?: AbortSignal) => {
  const setIsLoading = useConfigStore.getState().setIsLoading;
  const setQueueStatuses = useConfigStore.getState().setQueueStatuses;
  const setError = useConfigStore.getState().setError;

  try {
    setIsLoading(true);
    setQueueStatuses([]);
    setError(null);

    const response = await axios.get(GET_CONFIG_QUEUE_STATUS, { signal });

    if (response.status === HttpStatusCode.Ok) {
      setQueueStatuses([...response.data]);
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setQueueStatuses([]);
    setIsLoading(false);

    if (axios.isAxiosError(error)) {
      // Handle if the request is cancelled
      if (error.code === 'ERR_CANCELED') {
        return;
      }

      if (error.response?.status === HttpStatusCode.NotFound) {
        return true;
      }

      console.error(
        'Fail to retrieve queue statuses config:',
        error.response?.data || error.message
      );
      setError(error.response?.data?.message || 'Retrieve queue statuses config request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};
