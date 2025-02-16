import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Company } from '@/types/Company';

interface CompanyState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  company: Company | null;
  setCompany: (user: Company | null) => void;
  companies: Company[];
  setCompanies: (companies: Company[]) => void;
}

const useCompanyStore = create<CompanyState>()(
  devtools(
    persist(
      (set) => ({
        isLoading: false,
        setIsLoading: (isLoading) => set({ isLoading }),
        error: null,
        setError: (error) => set({ error }),
        company: null,
        setCompany: (company) => set({ company }),
        companies: [],
        setCompanies: (companies) => set({ companies }),
      }),
      { name: 'company-storage' }
    )
  )
);

export { useCompanyStore };
