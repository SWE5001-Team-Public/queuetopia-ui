import axios, { HttpStatusCode } from 'axios';
import { useAccountStore } from '@/store';
import { RegisterUser, User } from '@/types/Account';
import { LOGIN_URL, REGISTER_URL } from '@/endpoints';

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
    setUser({} as User);
    setError(null);

    const response = await axios.post(LOGIN_URL, {
      email,
      password,
    });

    // TODO: get user id

    if (response.status === HttpStatusCode.Ok) {
      setUser({ id: 'sample-id-1', email: response.data.user });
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

export const logout = () => {
  const logout = useAccountStore.getState().logout;
  logout();
};
