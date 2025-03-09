import axios, { HttpStatusCode } from 'axios';
import { useCompanyStore } from '@/store';
import { CreateCompany, EditCompany } from '@/types/Company';
import {
  CREATE_COMPANY_URL,
  DEACTIVATE_COMPANY_URL,
  EDIT_COMPANY_URL,
  GET_COMPANIES_URL,
  GET_COMPANY_URL,
} from '@/endpoints';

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

export const getCompanies = async (userId: string, signal?: AbortSignal) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setCompanies = useCompanyStore.getState().setCompanies;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setCompanies([]);
    setError(null);

    const response = await axios.get(GET_COMPANIES_URL + `/${userId}`, { signal });

    if (response.status === HttpStatusCode.Ok) {
      setCompanies([...response.data]);
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setCompanies([]);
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

export const getCompany = async (displayId: string, signal?: AbortSignal) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setCompany = useCompanyStore.getState().setCompany;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setCompany(null);
    setError(null);

    const cId = displayId.substring(1);
    const response = await axios.get(GET_COMPANY_URL + `/${cId}`, { signal });

    if (response.status === HttpStatusCode.Ok) {
      setCompany({ ...response.data });
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setCompany(null);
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

export const editCompany = async (company: EditCompany, userId: string) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(EDIT_COMPANY_URL, {
      id: company.id,
      name: company.name,
      uen: company.uen,
      email: company.email,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      await getCompanies(userId);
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

export const deactivateCompany = async (id: string, userId: string) => {
  const setIsLoading = useCompanyStore.getState().setIsLoading;
  const setError = useCompanyStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(DEACTIVATE_COMPANY_URL + '/' + id);

    setIsLoading(false);
    if (response.status === HttpStatusCode.Ok) {
      await getCompanies(userId);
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
