import { Drawer } from '@/components/Drawer';
import ChangePasswordModal from '@/components/profile/ChangePasswordModal';
import { useAccountStore } from '@/store';
import { Staff } from '@/types/Account';

const ProfileCard = () => {
  const user = useAccountStore((state) => state.user);

  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='card card-border bg-base-100 mt-8 w-96'>
        <div className='card-body'>
          <h2 className='card-title'>Your Profile</h2>
          <div className='mx-2'>
            <div className='grid grid-cols-12 gap-2'>
              <div className='col-span-4'>Name: </div>
              <div className='col-span-8'>
                {user?.firstName} {user?.lastName}
              </div>
              <div className='col-span-4'>Email: </div>
              <div className='col-span-8'>{user?.email}</div>
              <div className='col-span-4'>Role: </div>
              <div className='col-span-8'>
                <div className='badge badge-neutral'>{user?.role.replace('_', ' ')}</div>
              </div>
            </div>
          </div>
          <ChangePasswordModal user={user ?? ({} as Staff)} />
        </div>
      </div>
    </div>
  );
};

const Profile = () => {
  return <Drawer content={ProfileCard()} />;
};

export default Profile;
