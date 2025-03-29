import {
  GET_QUEUE_DETAILS_URL,
  GET_QUEUE_STATUS_URL,
  GET_STORE_BY_ID_URL,
  JOIN_QUEUE_URL,
} from '@/endpoints';
import { JoinQueueFormData, JoinQueueResponse, Queue, QueueStatus } from '@/types/Queue';
import { Store } from '@/types/Store';
import axios, { HttpStatusCode } from 'axios';

export const fetchQueueDetails = async (queueId: string, signal: AbortSignal): Promise<Store> => {
  const queueResponse = await axios.get(GET_QUEUE_DETAILS_URL + `/${queueId}`, { signal });

  if (queueResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue details:', queueResponse.data);
    return {} as Store;
  }

  const queue = queueResponse.data as Queue;
  const storeResponse = await axios.get(GET_STORE_BY_ID_URL + `/${queue.storeId}`, {
    signal,
  });

  if (storeResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch store details:', storeResponse.data);
    return {} as Store;
  }

  return storeResponse.data as Store;
};

export const joinQueue = async (
  queue: JoinQueueFormData,
  signal: AbortSignal
): Promise<JoinQueueResponse> => {
  const response = await axios.post(
    JOIN_QUEUE_URL,
    {
      name: queue.name,
      mobile_no: queue.mobileNo,
      pax: queue.pax,
      store_id: queue.storeId,
    },
    { signal }
  );

  if (response.status !== HttpStatusCode.Created) {
    console.error('Failed to fetch queue details:', response.data);
    return {} as JoinQueueResponse;
  }

  return response.data as JoinQueueResponse;
};

export const fetchQueueStatus = async (
  queueId: string,
  signal: AbortSignal
): Promise<QueueStatus> => {
  const queueResponse = await axios.get(GET_QUEUE_STATUS_URL + `/${queueId}`, { signal });

  if (queueResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue status:', queueResponse.data);
    return {} as QueueStatus;
  }

  const storeResponse = await axios.get(GET_STORE_BY_ID_URL + `/${queueResponse.data.storeId}`, {
    signal,
  });

  if (storeResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue details:', storeResponse.data);
    return {} as QueueStatus;
  }

  return {
    ...queueResponse.data,
    storeName: storeResponse.data.name,
    alias: storeResponse.data.alias,
  } as QueueStatus;
};
