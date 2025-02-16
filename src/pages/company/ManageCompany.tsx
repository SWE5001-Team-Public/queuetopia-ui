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

      <div className='card card-border bg-base-100 mt-8 w-full'>
        <div className='card-body'>
          <h2 className='card-title'>Manage Companies</h2>
          <div className='mx-2'>
            <div className='grid grid-cols-12 gap-2'>placeholder</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ManageCompany = () => {
  return <Drawer content={ProfileCard()} />;
};

export default ManageCompany;
