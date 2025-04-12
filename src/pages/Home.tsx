import { logout } from '@/api/account.api';
import { useAccountStore } from '@/store';
import { isEmpty } from 'lodash';
import toast from 'react-hot-toast';

const LogoutButton = () => {
  const onClickLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    await logout(new AbortController().signal);
    toast.success('You have been logged out');
  };

  return (
    <button
      className='btn btn-primary w-[48%]'
      onClick={onClickLogout}
    >
      Logout
    </button>
  );
};

const LoginButton = () => {
  return (
    <a
      href='/login'
      className='btn btn-primary w-[48%]'
    >
      Login
    </a>
  );
};

const RegisterButton = () => {
  return (
    <a
      href='/register'
      className='btn btn-neutral w-[48%]'
    >
      Register
    </a>
  );
};

const Home = () => {
  const user = useAccountStore((state) => state.user);

  if (user?.email) {
    window.location.href = '/profile';
  }

  const renderButtons = () => {
    if (isEmpty(user)) {
      return (
        <div className='mt-4 flex w-84 flex-row justify-between'>
          <LoginButton />
          <RegisterButton />
        </div>
      );
    }

    return (
      <>
        <div className='mt-4 text-center text-sm'>
          You're currently logged in as <span className='underline'>{user?.email}</span>.
        </div>
        <div className='mt-4 flex w-84 justify-center'>
          <LogoutButton />
        </div>
      </>
    );
  };

  return (
    <div className='flex h-screen flex-col items-center justify-center'>
      <h1 className='text-3xl font-bold'>Welcome to QueueTopia</h1>
      {renderButtons()}
    </div>
  );
};

export default Home;
