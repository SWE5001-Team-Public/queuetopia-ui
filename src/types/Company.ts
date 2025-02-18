export type Company = {
  id: string;
  cId: number;
  internalId: string;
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
