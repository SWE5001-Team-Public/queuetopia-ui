import {
  EDIT_RESERVATION_STATUS_URL,
  GET_RESERVATION_STATUS_URL,
  GET_STORE_BY_ID_URL,
  CREATE_RESERVATION_URL,
  GET_RESERVATION_WAITING_TIME_URL,
  GET_RESERVATION_WAIT_LIST_URL,
  GET_CONFIG_RESERVATION_STATUS,
} from '@/endpoints';
import {
  EditQueueStatusResponse,
  EditReservationStatus,
  CreateReservationFormData,
  CreateReservationResponse,
  ReservationStatus,
  Reservation,
} from '@/types/Reservation';
import axios, { HttpStatusCode } from 'axios';
import { fetchQueueId } from './queue.api';
import { Config } from '@/types/Config';

export const fetchConfigStatus = async (signal: AbortSignal): Promise<Config[]> => {
  const response = await axios.get(GET_CONFIG_RESERVATION_STATUS, { signal });

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch config reservation status:', response.data);
    return [] as Config[];
  }

  return response.data as Config[];
};

export const createReservation = async (
  queue: CreateReservationFormData,
  signal: AbortSignal
): Promise<CreateReservationResponse> => {
  const response = await axios.post(
    CREATE_RESERVATION_URL,
    {
      name: queue.name,
      mobile_no: queue.mobileNo,
      pax: queue.pax,
      store_id: queue.storeId,
      queue_id: queue.queueId,
    },
    { signal }
  );

  if (response.status !== HttpStatusCode.Created) {
    console.error('Failed to join queue:', response.data);
    return {} as CreateReservationResponse;
  }

  return response.data as CreateReservationResponse;
};

export const fetchReservationStatus = async (
  queueId: string,
  signal: AbortSignal
): Promise<ReservationStatus> => {
  const queueResponse = await axios.get(GET_RESERVATION_STATUS_URL + `/${queueId}`, { signal });

  if (queueResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue status:', queueResponse.data);
    return {} as ReservationStatus;
  }

  const storeResponse = await axios.get(GET_STORE_BY_ID_URL + `/${queueResponse.data.storeId}`, {
    signal,
  });

  if (storeResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch queue details:', storeResponse.data);
    return {} as ReservationStatus;
  }

  return {
    ...queueResponse.data,
    storeName: storeResponse.data.name,
    alias: storeResponse.data.alias,
  } as ReservationStatus;
};

export const editReservation = async (
  queue: EditReservationStatus,
  signal: AbortSignal
): Promise<EditQueueStatusResponse> => {
  const response = await axios.post(
    EDIT_RESERVATION_STATUS_URL,
    {
      id: queue.id,
      status: queue.status,
    },
    { signal }
  );

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Failed to edit reservation:', response.data);
    return {} as EditQueueStatusResponse;
  }

  return response.data as EditQueueStatusResponse;
};

export const cancelReservation = async (
  queue: EditReservationStatus,
  signal: AbortSignal
): Promise<EditQueueStatusResponse> => {
  const response = await axios.post(
    EDIT_RESERVATION_STATUS_URL,
    {
      id: queue.id,
      status: 'Cancelled',
    },
    { signal }
  );

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Failed to cancel queue:', response.data);
    return {} as EditQueueStatusResponse;
  }

  return response.data as EditQueueStatusResponse;
};

export const fetchAvgWaitingTime = async (
  queueId: string,
  signal: AbortSignal
): Promise<number> => {
  const queueResponse = await axios.get(GET_RESERVATION_WAITING_TIME_URL + `/${queueId}`, {
    signal,
  });

  if (queueResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch waiting time:', queueResponse.data);
    return 0;
  }

  return queueResponse.data / 60; // Convert seconds to minutes
};

export const fetchAvgWaitingTimeByQId = async (
  qId: string,
  signal: AbortSignal
): Promise<number> => {
  const queueId = await fetchQueueId(qId, signal);

  if (!queueId) {
    return 0;
  }

  const queueResponse = await axios.get(GET_RESERVATION_WAITING_TIME_URL + `/${queueId}`, {
    signal,
  });

  if (queueResponse.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch waiting time:', queueResponse.data);
    return 0;
  }

  return queueResponse.data / 60; // Convert seconds to minutes
};

export const fetchWaitlist = async (
  qId: string,
  statuses: string[],
  signal: AbortSignal
): Promise<Reservation[]> => {
  const queueId = await fetchQueueId(qId, signal);

  if (!queueId) {
    return [] as Reservation[];
  }

  const response = await axios.get(
    GET_RESERVATION_WAIT_LIST_URL + `/${queueId}?status=${statuses.join(',')}`,
    { signal }
  );

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch waitlist:', response.data);
    return [] as Reservation[];
  }

  return response.data as Reservation[];
};

export const fetchWaitlistCount = async (queueId: string, signal: AbortSignal): Promise<number> => {
  if (!queueId) {
    return 0;
  }

  const response = await axios.get(GET_RESERVATION_WAIT_LIST_URL + `/${queueId}?status=Waiting`, {
    signal,
  });

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Failed to fetch waitlist:', response.data);
    return 0;
  }

  return response.data.length;
};
