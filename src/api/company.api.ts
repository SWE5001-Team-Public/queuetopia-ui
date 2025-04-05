import { GET_COMPANY_URL } from '@/endpoints';
import { Company } from '@/types/Company';
import axios, { HttpStatusCode } from 'axios';

export const fetchCompany = async (displayId: string, signal?: AbortSignal) => {
  try {
    const cId = displayId.substring(1);
    const response = await axios.get(GET_COMPANY_URL + `/${cId}`, { signal });

    if (response.status !== HttpStatusCode.Ok) {
      console.error('Failed to fetch company details:', response.data);
      return {} as Company;
    }

    return response.data as Company;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error('Fail to retrieve company details:', error.response?.data || error.message);
    } else {
      console.error('Unexpected error:', error);
    }
  }

  return {} as Company;
};
