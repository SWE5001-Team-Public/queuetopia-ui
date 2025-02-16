export type Company = {
  id: string;
  name: string;
  uen: string;
  email: string;
  userId: string;
};

export type CreateCompany = {
  name: string;
  uen: string;
  email: string;
  userId: string;
};
