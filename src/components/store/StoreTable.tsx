import { getStores } from '@/actions/store.action';
import { useCompanyStore, useStoreStore } from '@/store';
import React, { useEffect } from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { Store } from '@/types/Store';
import EditStoreModal from './EditStoreModal';
import DeleteStoreButton from './DeleteStoreButton';
import { isEmpty } from 'lodash';
import { Company } from '@/types/Company';
import Loader from '../Loader';

const showEmptyTable = () => {
  return (
    <div className='flex h-36 items-center justify-center'>
      <p className='font-semibold text-gray-500'>No stores created</p>
    </div>
  );
};

const generateTable = (headers: string[], stores: Store[], company: Company) => {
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
          {stores.map((store, index) => {
            return (
              <tr key={store.id}>
                <th>{index + 1}</th>
                <td className='min-w-36'>
                  <Link
                    to={
                      '/company/' +
                      company.displayId +
                      '/store/' +
                      store.displayId +
                      '/queue/manage'
                    }
                    className='flex flex-row items-center gap-2'
                  >
                    {store.name}{' '}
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
                <td className='min-w-24'>{store.alias}</td>
                <td>
                  <div className='flex space-x-2'>
                    <EditStoreModal
                      store={store}
                      companyId={company.cId}
                    />
                    <DeleteStoreButton
                      id={store.id}
                      cId={company.cId}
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

const StoreTable: React.FC = () => {
  const company = useCompanyStore((state) => state.company);
  const stores = useStoreStore((state) => state.stores);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCompanies() {
      if (company?.cId) {
        await getStores(company.cId, controller.signal);
      }
    }

    fetchCompanies();

    return () => {
      controller.abort();
    };
  }, [company?.cId]);

  const headers = ['#', 'Store Name', 'Alias', 'Actions'];

  if (useCompanyStore.getState().isLoading) {
    return <Loader />;
  } else if (stores.length === 0 || isEmpty(company)) {
    return showEmptyTable();
  }

  return generateTable(headers, stores, company);
};

export default StoreTable;
