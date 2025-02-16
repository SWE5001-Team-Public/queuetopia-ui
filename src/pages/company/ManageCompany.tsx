import CompanyTable from '@/components/company/CompanyTable';
import CreateCompanyModal from '@/components/company/CreateCompanyModal';
import { Drawer } from '@/components/Drawer';

const ProfileCard = () => {
  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='mt-4 flex w-full flex-row justify-between'>
        <h2 className='ml-4 text-lg font-semibold'>Companies</h2>
        <div className='mr-4'>
          <CreateCompanyModal />
        </div>
      </div>

      <div className='mt-4 w-full px-2'>
        <div className='mx-2'>
          <CompanyTable />
        </div>
      </div>
    </div>
  );
};

const ManageCompany = () => {
  return <Drawer content={ProfileCard()} />;
};

export default ManageCompany;
