import { getStores } from '@/actions/store.action';
import { useCompanyStore, useStoreStore } from '@/store';
import React, { useEffect } from 'react';
import { FaArrowUpRightFromSquare, FaRegTrashCan } from 'react-icons/fa6';
import { toastUnderConstruction } from '../utils';
import { Link } from 'react-router-dom';
import { Store } from '@/types/Store';
import EditStoreModal from './EditStoreModal';

const showEmptyTable = () => {
  return (
    <div className='flex h-36 items-center justify-center'>
      <p className='font-semibold text-gray-500'>No stores created</p>
    </div>
  );
};

const generateTable = (headers: string[], stores: Store[], companyId: number) => {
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
                    to={'/company/' + companyId + '/store/manage'}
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
                <td className='min-w-36'>{store.alias}</td>
                <td className='flex space-x-2'>
                  <EditStoreModal
                    store={store}
                    companyId={companyId}
                  />
                  <button
                    className='btn btn-sm btn-error btn-outline'
                    onClick={toastUnderConstruction}
                  >
                    <FaRegTrashCan />
                  </button>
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
    async function fetchCompanies() {
      if (company?.cId) {
        await getStores(company.cId);
      }
    }

    fetchCompanies();
  }, [company?.cId]);

  const headers = ['#', 'Store Name', 'Alias', 'Actions'];

  if (stores.length === 0) {
    return showEmptyTable();
  }

  return generateTable(headers, stores, company?.cId ?? 0);
};

export default StoreTable;
