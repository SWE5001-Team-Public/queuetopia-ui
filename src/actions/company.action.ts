import axios, { HttpStatusCode } from 'axios';
import { useCompanyStore } from '@/store';
import { CreateCompany } from '@/types/Company';
import { CREATE_COMPANY_URL } from '@/endpoints';

export const createCompany = async (company: CreateCompany) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(CREATE_COMPANY_URL, {
      name: company.name,
      uen: company.uen,
      email: company.email,
      user_id: company.userId,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Created) {
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Create company failed:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Create company request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};
