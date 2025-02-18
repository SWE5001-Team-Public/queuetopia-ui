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
};
