export type CreateReservationFormData = {
  name: string;
  mobileNo: string;
  pax: number;
  storeId: string;
  queueId: string;
};

export type CreateReservationResponse = {
  id: string;
  queue_no: number;
  store_id: string;
};

export type Reservation = {
  id: string;
  queueNo: number;
  name: string;
  mobileNo: string;
  pax: number;
  status: string;
  queueId: string;
  storeId: string;
  createdAt: string;
  updatedAt: string;
  calledAt?: string;
};

export type ReservationStatus = Reservation & {
  storeName?: string;
  alias?: string;
};

export type EditReservationStatus = {
  id: string;
  status: string;
};

export type EditQueueStatusResponse = {
  id: string;
  queueId: string;
  message: string;
  status: string;
};
