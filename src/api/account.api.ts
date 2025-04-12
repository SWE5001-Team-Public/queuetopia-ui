import { getProfile } from '@/actions/account.action';
import { CONFIRM_EMAIL_URL, LOGIN_URL, LOGOUT_URL } from '@/endpoints';
import {
  useAccountStore,
  useCompanyStore,
  useConfigStore,
  useQueueStore,
  useStoreStore,
} from '@/store';
import { ConfirmEmailRequest, ConfirmEmailResponse, LoginRequest } from '@/types/Account';
import axios, { HttpStatusCode } from 'axios';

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
  const response = await axios.post(
    LOGIN_URL,
    {
      email: req.email,
      password: req.password,
    },
    { signal }
  );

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

  await axios.post(LOGOUT_URL, null, {
    signal,
    headers: {
      'X-Session-Token': session,
    },
  });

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
