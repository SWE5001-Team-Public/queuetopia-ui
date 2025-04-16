export type User = {
  id: string;
  uId?: number;
  email: string;
  firstName: string;
  lastName: string;
  displayId?: string;
};

export type RegisterUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type ConfirmEmailRequest = {
  email: string;
};

export type ConfirmEmailResponse = {
  message: string;
  email: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type CreateStaffRequest = {
  firstName: string;
  lastName: string;
  email: string;
  cId: number;
};

export type Staff = User & {
  role: string;
  emailConfirmed: boolean;
  deactivated: boolean;
  companyId: number;
  createdAt: string;
  updatedAt: string;
  confirmedAt: string;
};

export type EditStaffActiveStatus = {
  email: string;
  deactivated: boolean;
};

export type ChangePasswordRequest = {
  email: string;
  oldPassword: string;
  newPassword: string;
};
