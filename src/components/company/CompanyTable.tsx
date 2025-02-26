import { getCompanies } from '@/actions/company.action';
import { useAccountStore, useCompanyStore } from '@/store';
import { Company } from '@/types/Company';
import React, { useEffect } from 'react';
import { FaArrowUpRightFromSquare, FaPencil, FaRegTrashCan } from 'react-icons/fa6';
import { toastUnderConstruction } from '../utils';
import { Link } from 'react-router-dom';

const showEmptyTable = () => {
  return (
    <div className='flex h-36 items-center justify-center'>
      <p className='font-semibold text-gray-500'>No existing companies yet</p>
    </div>
  );
};

const generateTable = (headers: string[], companies: Company[]) => {
  return (
    <div className='overflow-x-auto'>
      <table className='table'>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {companies.map((company, index) => {
            return (
              <tr key={company.id}>
                <th>{index + 1}</th>
                <td className='min-w-36'>
                  <Link
                    to={'/company/' + company.displayId + '/store/manage'}
                    className='flex flex-row items-center gap-2'
                  >
                    {company.name}{' '}
                    <div className='min-w-4'>
                      <FaArrowUpRightFromSquare
                        data-tooltip-id='tooltip'
                        data-tooltip-content='Manage Stores'
                        data-tooltip-place='right'
                        size={14}
                      />
                    </div>
                  </Link>
                </td>
                <td className='min-w-36'>{company.uen}</td>
                <td className='min-w-36'>{company.email}</td>
                <td>
                  <div className='flex space-x-2'>
                    <button
                      className='btn btn-sm btn-primary btn-outline'
                      onClick={toastUnderConstruction}
                    >
                      <FaPencil />
                    </button>
                    <button
                      className='btn btn-sm btn-error btn-outline'
                      onClick={toastUnderConstruction}
                    >
                      <FaRegTrashCan />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const CompanyTable: React.FC = () => {
  const user = useAccountStore((state) => state.user);
  const companies = useCompanyStore((state) => state.companies);

  useEffect(() => {
    async function fetchCompanies() {
      await getCompanies(user?.id ?? '');
    }

    fetchCompanies();
  }, []);

  const headers = ['#', 'Company Name', 'UEN', 'Email', 'Actions'];

  if (companies.length === 0) {
    return showEmptyTable();
  }

  return generateTable(headers, companies);
};

export default CompanyTable;
