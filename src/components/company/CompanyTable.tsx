import { getCompanies } from '@/actions/company.action';
import { useAccountStore, useCompanyStore } from '@/store';
import { Company } from '@/types/Company';
import React, { useEffect } from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import EditCompanyModal from './EditCompanyModal';
import DeleteCompanyButton from './DeleteCompanyButton';
import Loader from '../Loader';
import { isEmpty } from 'lodash';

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
                    <EditCompanyModal company={company} />
                    <DeleteCompanyButton
                      id={company.id}
                      userId={company.userId}
                    />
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
    const controller = new AbortController();

    async function fetchCompanies() {
      if (user?.id) {
        await getCompanies(user?.id ?? '', controller.signal);
      }
    }

    fetchCompanies();

    return () => {
      controller.abort();
    };
  }, [user?.id]);

  const headers = ['#', 'Company Name', 'UEN', 'Email', 'Actions'];

  if (useCompanyStore.getState().isLoading) {
    return <Loader />;
  } else if (companies.length === 0 || isEmpty(user)) {
    return showEmptyTable();
  }

  return generateTable(headers, companies);
};

export default CompanyTable;
