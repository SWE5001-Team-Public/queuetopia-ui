export type User = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
};

export type RegisterUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
