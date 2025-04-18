import {
  GET_QUEUE_DETAILS_BY_Q_ID_URL,
  GET_QUEUE_DETAILS_URL,
  GET_STORE_BY_ID_URL,
} from '@/endpoints';
import { Queue } from '@/types/Queue';

import { Store } from '@/types/Store';
import axios, { HttpStatusCode } from 'axios';

export const fetchQueueDetails = async (
  queueId: string,
  signal: AbortSignal
): Promise<{ store: Store; queue: Queue }> => {
  const queueResponse = await axios.get(GET_QUEUE_DETAILS_URL + `/${queueId}`, { signal });

  if (queueResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue details:', queueResponse.data);
    return { store: {} as Store, queue: {} as Queue };
  }

  const queue = queueResponse.data as Queue;
  const storeResponse = await axios.get(GET_STORE_BY_ID_URL + `/${queue.storeId}`, {
    signal,
  });

  if (storeResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch store details:', storeResponse.data);
    return { store: {} as Store, queue };
  }

  return { store: storeResponse.data as Store, queue };
};

export const fetchQueueId = async (displayId: string, signal: AbortSignal): Promise<string> => {
  const qId = displayId.substring(1);
  const response = await axios.get(GET_QUEUE_DETAILS_BY_Q_ID_URL + `/${qId}`, { signal });

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue id:', response.data);
    return '';
  }

  return response.data.id as string;
};
