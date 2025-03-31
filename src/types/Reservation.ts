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
