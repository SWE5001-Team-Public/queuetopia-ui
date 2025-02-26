export type Store = {
  id: string;
  sId: number;
  name: string;
  alias?: string;
  companyId: string;
  displayId: string;
};

export type CreateStore = {
  name: string;
  alias?: string;
  companyId: string;
  cId: number;
};

export type EditStore = {
  id: string;
  name: string;
  alias?: string;
  cId: number;
};
