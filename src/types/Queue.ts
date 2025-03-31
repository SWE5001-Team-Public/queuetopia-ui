export type Queue = {
  id: string;
  qId: number;
  queueType: string;
  description?: string;
  status: string;
  capacity: number;
  waitingTime: number;
  deactivated: boolean;
  displayId: string;
  storeId: string;
};

export type CreateStoreQueue = {
  queueType: string;
  description?: string;
  storeId: string;
};

export type EditStoreQueueDetails = {
  id: string;
  queueType: string;
  description?: string;
  capacity: number;
  waitingTime: number;
  storeId: string;
};

export type EditStoreQueueStatus = {
  id: string;
  status: string;
};

export type EditStoreQueueActiveStatus = {
  id: string;
  deactivated: boolean;
};

export type JoinQueueFormData = {
  name: string;
  mobileNo: string;
  pax: number;
  storeId: string;
  queueId: string;
};

export type JoinQueueResponse = {
  id: string;
  queue_no: number;
  store_id: string;
};

export type QueueStatus = {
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
  storeName?: string;
  alias?: string;
};
