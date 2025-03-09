export type Queue = {
  id: string;
  qId: number;
  queueType: string;
  description?: string;
  status: string;
  capacity: number;
  waitingTime: number;
  deactivated: boolean;
  storeId: string;
};

export type CreateStoreQueue = {
  queueType: string;
  description?: string;
  storeId: string;
};
