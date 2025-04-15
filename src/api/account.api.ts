import { getProfile } from '@/actions/account.action';
import {
  CONFIRM_EMAIL_URL,
  LOGIN_URL,
  LOGOUT_URL,
  REGISTER_STAFF_URL,
  SESSION_CHECK_URL,
} from '@/endpoints';
import {
  useAccountStore,
  useCompanyStore,
  useConfigStore,
  useQueueStore,
  useStoreStore,
} from '@/store';
import {
  ConfirmEmailRequest,
  ConfirmEmailResponse,
  CreateStaffRequest,
  LoginRequest,
} from '@/types/Account';
import axios, { HttpStatusCode } from 'axios';
import toast from 'react-hot-toast';

export const confirmEmail = async (
  req: ConfirmEmailRequest,
  signal: AbortSignal
): Promise<ConfirmEmailResponse> => {
  const response = await axios.post(CONFIRM_EMAIL_URL, { email: req.email }, { signal });

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Invalid email confirmation request:', response.data);
    return {} as ConfirmEmailResponse;
  }

  return response.data as ConfirmEmailResponse;
};

export const login = async (req: LoginRequest, signal: AbortSignal) => {
  const response = await axios.post(LOGIN_URL, req, { signal });

  if (response.status !== HttpStatusCode.Ok) {
    console.error('Login failed:', response.data);
    return false;
  }

  const setSession = useAccountStore.getState().setSession;
  setSession(response.data.session_token);

  await getProfile(response.data.user);

  return true;
};

export const logout = async (signal: AbortSignal) => {
  const session = useAccountStore.getState().session;

  try {
    await axios.post(LOGOUT_URL, null, {
      signal,
      headers: {
        'X-Session-Token': session,
      },
    });
  } catch (error) {
    console.warn('Session has already timed out:', error);
  }

  const resetAccount = useAccountStore.getState().reset;
  const resetCompany = useCompanyStore.getState().reset;
  const resetConfig = useConfigStore.getState().reset;
  const resetQueue = useQueueStore.getState().reset;
  const resetStore = useStoreStore.getState().reset;

  resetAccount();
  resetCompany();
  resetConfig();
  resetQueue();
  resetStore();

  return true;
};

export const verifySession = async (signal: AbortSignal) => {
  const reset = async () => {
    await logout(signal);
    return false;
  };

  const session = useAccountStore.getState().session;
  if (!session) {
    return reset();
  }

  try {
    const response = await axios.get(SESSION_CHECK_URL, {
      signal,
      headers: {
        'X-Session-Token': session,
      },
    });

    if (response.status === HttpStatusCode.Unauthorized) {
      return reset();
    }

    return response.status === HttpStatusCode.Ok;
  } catch (error) {
    toast.error('Your session has expired');
    console.warn('Session verification failed:', error);
    return reset();
  }
};

export const createStaff = async (
  req: CreateStaffRequest,
  signal: AbortSignal
): Promise<boolean> => {
  const response = await axios.post(
    REGISTER_STAFF_URL,
    {
      first_name: req.firstName,
      last_name: req.lastName,
      email: req.email,
      c_id: req.cId,
    },
    { signal }
  );

  if (response.status !== HttpStatusCode.Created) {
    console.error('Failed to create staff account:', response.data);
    return false;
  }

  return true;
};
