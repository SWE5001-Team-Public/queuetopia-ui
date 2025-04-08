import { CONFIRM_EMAIL_URL } from '@/endpoints';
import { ConfirmEmailRequest, ConfirmEmailResponse } from '@/types/Account';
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
