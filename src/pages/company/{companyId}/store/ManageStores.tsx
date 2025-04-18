import { getCompany } from '@/actions/company.action';
import CreateStoreModal from '@/components/store/CreateStoreModal';
import { Drawer } from '@/components/Drawer';
import { useAccountStore, useCompanyStore } from '@/store';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import StoreTable from '@/components/store/StoreTable';
import CreateStaffModal from '@/components/staff/CreateStaffModal';
import StaffTable from '@/components/staff/StaffTable';

const StoreCard = () => {
  const { companyId } = useParams();
  const company = useCompanyStore((state) => state.company);
  const user = useAccountStore((state) => state.user);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCompany() {
      await getCompany(companyId ?? '', controller.signal);
    }

    fetchCompany();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='mt-4 flex w-full flex-row justify-between'>
        <h2 className='ml-4 text-lg font-semibold'>
          {company?.name ? company?.name + "'s " : ''}Stores
        </h2>
        <div className='mr-4'>
          <CreateStoreModal />
        </div>
      </div>

      <div className='mt-4 w-full px-2'>
        <div className='mx-2'>
          <StoreTable />
        </div>
      </div>

      {['ADMINISTRATOR', 'BUSINESS_OWNER'].includes(user?.role ?? '') && (
        <>
          <div className='mt-4 flex w-full flex-row justify-between'>
            <h2 className='ml-4 text-lg font-semibold'>Staff Accounts</h2>
            <div className='mr-4'>
              <CreateStaffModal displayId={companyId ?? ''} />
            </div>
          </div>

          <div className='mt-4 w-full px-2'>
            <div className='mx-2'>
              <StaffTable displayId={companyId ?? ''} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const ManageStores = () => {
  return <Drawer content={StoreCard()} />;
};

export default ManageStores;
