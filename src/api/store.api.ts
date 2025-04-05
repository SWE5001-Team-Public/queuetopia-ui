import { GET_STORE_URL } from '@/endpoints';
import { Store } from '@/types/Store';
import axios, { HttpStatusCode } from 'axios';

export const fetchStore = async (displayId: string, signal?: AbortSignal) => {
  try {
    const sId = displayId.substring(1);
    const response = await axios.get(GET_STORE_URL + `/${sId}`, { signal });

    if (response.status !== HttpStatusCode.Ok) {
      console.error('Failed to fetch store details:', response.data);
      return {} as Store;
    }

    return response.data as Store;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error('Fail to retrieve store details:', error.response?.data || error.message);
    } else {
      console.error('Unexpected error:', error);
    }
  }

  return {} as Store;
};
