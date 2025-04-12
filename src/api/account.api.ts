import { getProfile } from '@/actions/account.action';
import { CONFIRM_EMAIL_URL, LOGIN_URL } from '@/endpoints';
import { useAccountStore } from '@/store';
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
