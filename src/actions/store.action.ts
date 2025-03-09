import axios, { HttpStatusCode } from 'axios';
import { useStoreStore } from '@/store';
import {
  CREATE_STORE_URL,
  DEACTIVATE_STORE_URL,
  EDIT_STORE_URL,
  GET_STORE_URL,
  GET_STORES_URL,
} from '@/endpoints';
import { CreateStore, EditStore } from '@/types/Store';

export const createStore = async (store: CreateStore) => {
  const setIsLoading = useStoreStore.getState().setIsLoading;
  const setError = useStoreStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(CREATE_STORE_URL, {
      name: store.name,
      alias: store?.alias,
      company_id: store.companyId,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Created) {
      await getStores(store.cId);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Create store failed:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Create store request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const getStores = async (cId: number, signal?: AbortSignal) => {
  const setIsLoading = useStoreStore.getState().setIsLoading;
  const setStores = useStoreStore.getState().setStores;
  const setError = useStoreStore.getState().setError;

  try {
    setIsLoading(true);
    setStores([]);
    setError(null);

    const response = await axios.get(GET_STORES_URL + `/${cId}`, { signal });

    if (response.status === HttpStatusCode.Ok) {
      setStores([...response.data]);
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setStores([]);
    setIsLoading(false);

    if (axios.isAxiosError(error)) {
      // Handle if the request is cancelled
      if (error.code === 'ERR_CANCELED') {
        return;
      }

      if (error.response?.status === HttpStatusCode.NotFound) {
        return true;
      }

      console.error('Fail to retrieve stores:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Retrieve stores request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const getStore = async (displayId: string, signal?: AbortSignal) => {
  const setIsLoading = useStoreStore.getState().setIsLoading;
  const setStore = useStoreStore.getState().setStore;
  const setError = useStoreStore.getState().setError;

  try {
    setIsLoading(true);
    setStore(null);
    setError(null);

    const sId = displayId.substring(1);
    const response = await axios.get(GET_STORE_URL + `/${sId}`, { signal });

    if (response.status === HttpStatusCode.Ok) {
      setStore({ ...response.data });
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setStore(null);
    setIsLoading(false);

    if (axios.isAxiosError(error)) {
      // Handle if the request is cancelled
      if (error.code === 'ERR_CANCELED') {
        return;
      }

      if (error.response?.status === HttpStatusCode.NotFound) {
        return true;
      }

      console.error('Fail to retrieve companies:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Retrieve companies request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const editStore = async (store: EditStore) => {
  const setIsLoading = useStoreStore.getState().setIsLoading;
  const setError = useStoreStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(EDIT_STORE_URL, {
      id: store.id,
      name: store.name,
      alias: store?.alias,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      await getStores(store.cId);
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
  }
};

export const deactivateStore = async (id: string, cId: number) => {
  const setIsLoading = useStoreStore.getState().setIsLoading;
  const setError = useStoreStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(DEACTIVATE_STORE_URL + '/' + id);

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      await getStores(cId);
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
  }
};
