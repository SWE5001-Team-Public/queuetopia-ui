export type User = {
  id: string;
  uId: number;
  email: string;
  firstName?: string;
  lastName?: string;
  displayId?: string;
};

export type RegisterUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
