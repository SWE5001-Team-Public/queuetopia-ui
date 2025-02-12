import axios, { HttpStatusCode } from 'axios';
import { useAccountStore } from '@/store';
import { RegisterUser } from '@/types/Account';
import { GET_PROFILE_URL, LOGIN_URL, REGISTER_URL } from '@/endpoints';

export const register = async (user: RegisterUser) => {
  const setIsLoading = useAccountStore.getState().setIsLoading;
  const setError = useAccountStore.getState().setError;

  try {
    setIsLoading(true);
    setError(null);

    const response = await axios.post(REGISTER_URL, {
      first_name: user.firstName,
      last_name: user.lastName,
      email: user.email,
      password: user.password,
    });

    setIsLoading(false);
    if (response.status === HttpStatusCode.Created) {
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Registration failed:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Registration request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const login = async (email: string, password: string) => {
  const setIsLoading = useAccountStore.getState().setIsLoading;
  const setUser = useAccountStore.getState().setUser;
  const setError = useAccountStore.getState().setError;

  try {
    setIsLoading(true);
    setUser(null);
    setError(null);

    const response = await axios.post(LOGIN_URL, {
      email,
      password,
    });

    if (response.status === HttpStatusCode.Ok) {
      // TODO: get and set user data from response
      setUser({ id: 'sample-id-1', email: response.data.user, firstName: 'John', lastName: 'Doe' });
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Login failed:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Login request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const getProfile = async (email: string) => {
  const setIsLoading = useAccountStore.getState().setIsLoading;
  const setUser = useAccountStore.getState().setUser;
  const setError = useAccountStore.getState().setError;

  try {
    setIsLoading(true);
    setUser(null);
    setError(null);

    const response = await axios.get(GET_PROFILE_URL + `/${email}`);

    if (response.status === HttpStatusCode.Ok) {
      // TODO: get and set user data from response
      setUser({
        id: 'sample-id-1',
        email: response.data.email,
        firstName: response.data.first_name,
        lastName: response.data.last_name,
      });
      setIsLoading(false);
      return true;
    }

    return false;
  } catch (error: unknown) {
    setIsLoading(false);
    if (axios.isAxiosError(error)) {
      console.error('Fail to retrieve profile:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Retrieve profile request failed');
    } else {
      console.error('Unexpected error:', error);
      setError('An unexpected error occurred');
    }
  }
};

export const logout = () => {
  const logout = useAccountStore.getState().logout;
  logout();
};
