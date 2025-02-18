export type Company = {
  id: string;
  cId: number;
  name: string;
  uen: string;
  email: string;
  userId: string;
  displayId: string;
};

export type CreateCompany = {
  name: string;
  uen: string;
  email: string;
  userId: string;
};
