import axios, { HttpStatusCode } from 'axios';
import { useQueueStore } from '@/store';
import {
  CREATE_STORE_QUEUE_URL,
  EDIT_STORE_QUEUE_ACTIVE_STATUS_URL,
  EDIT_STORE_QUEUE_DETAILS_URL,
  EDIT_STORE_QUEUE_STATUS_URL,
  GET_QUEUES_URL,
} from '@/endpoints';
import {
  CreateStoreQueue,
  EditStoreQueueActiveStatus,
  EditStoreQueueDetails,
  EditStoreQueueStatus,
} from '@/types/Queue';

export const createQueue = async (queue: CreateStoreQueue) => {
  const setIsLoading = useQueueStore.getState().setIsLoading;
  const setError = useQueueStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(CREATE_STORE_QUEUE_URL, {
      queue_type: queue.queueType,
      description: queue?.description,
      store_id: queue.storeId,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Created) {
      await getQueues(queue.storeId);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      setError(error.response?.data?.detail || 'Create store queue request failed');
      console.error('Create store queue failed:', error.response?.data || error.message);
    } else {
      setError('An unexpected error occurred');
      console.error('Unexpected error:', error);
    }
    throw error;
  }
};

export const getQueues = async (storeId: string, signal?: AbortSignal) => {
  const setIsLoading = useQueueStore.getState().setIsLoading;
  const setQueues = useQueueStore.getState().setQueues;
  const setError = useQueueStore.getState().setError;

  try {
    setIsLoading(true);
    setQueues([]);
    setError(null);

    const response = await axios.get(GET_QUEUES_URL + `/${storeId}`, { signal });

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
      // Handle if the request is cancelled
      if (error.code === 'ERR_CANCELED') {
        return;
      }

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

export const editQueueDetails = async (queue: EditStoreQueueDetails) => {
  const setIsLoading = useQueueStore.getState().setIsLoading;
  const setError = useQueueStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(EDIT_STORE_QUEUE_DETAILS_URL, {
      id: queue.id,
      queue_type: queue.queueType,
      description: queue.description,
      capacity: queue.capacity,
      waiting_time: queue.waitingTime,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      await getQueues(queue.storeId);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Edit store failed:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Edit store request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
    throw error;
  }
};

export const toggleQueueStatus = async (queue: EditStoreQueueStatus) => {
  const setIsLoading = useQueueStore.getState().setIsLoading;
  const setError = useQueueStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(EDIT_STORE_QUEUE_STATUS_URL, {
      id: queue.id,
      status: queue.status,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Edit store queue status failed:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Edit store queue status request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
    throw error;
  }
};

export const toggleQueueActiveStatus = async (queue: EditStoreQueueActiveStatus) => {
  const setIsLoading = useQueueStore.getState().setIsLoading;
  const setError = useQueueStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(EDIT_STORE_QUEUE_ACTIVE_STATUS_URL, {
      id: queue.id,
      deactivated: queue.deactivated,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error(
        'Edit store queue active status failed:',
        error.response?.data || error.message
      );
      setError(error.response?.data?.message || 'Edit store queue active status request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
    throw error;
  }
};
