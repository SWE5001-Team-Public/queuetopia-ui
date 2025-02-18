import axios, { HttpStatusCode } from 'axios';
import { useCompanyStore } from '@/store';
import { CreateCompany } from '@/types/Company';
import { CREATE_COMPANY_URL, GET_COMPANIES_URL, GET_COMPANY_URL } from '@/endpoints';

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
      await getCompanies(company.userId);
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

export const getCompanies = async (userId: string) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setCompanies = useCompanyStore.getState().setCompanies;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setCompanies([]);
    setError(null);

    const response = await axios.get(GET_COMPANIES_URL + `/${userId}`);

    if (response.status === HttpStatusCode.Ok) {
      setCompanies([...response.data]);
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      if (error.response?.status === HttpStatusCode.NotFound) {
        setIsLoading(false);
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

export const getCompany = async (internalId: string) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setCompany = useCompanyStore.getState().setCompany;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setCompany(null);
    setError(null);

    const cId = internalId.substring(1);
    const response = await axios.get(GET_COMPANY_URL + `/${cId}`);

    if (response.status === HttpStatusCode.Ok) {
      setCompany({ ...response.data });
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      if (error.response?.status === HttpStatusCode.NotFound) {
        setIsLoading(false);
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
