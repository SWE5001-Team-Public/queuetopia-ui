import { config } from '@/config';
import profileImg from '@/assets/user-icon.png';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '@/api/account.api';

interface NavbarProps {
  menuIcon: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({ menuIcon }) => {
  const navigate = useNavigate();

  const onClickLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    await logout(new AbortController().signal);
    toast.success('You have been logged out');
    navigate('/login');
  };

  return (
    <div className='navbar bg-base-100 shadow-sm'>
      <div className='flex-none'>{menuIcon}</div>
      <div className='flex-1'>
        <div className='ml-4 text-xl font-semibold'>{config.appName}</div>
      </div>
      <div className='flex-none'>
        <div className='dropdown dropdown-end mr-4'>
          <button className='btn btn-ghost btn-circle'>
            <div className='indicator'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-5 w-5'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                {' '}
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
                />{' '}
              </svg>
              <span className='badge badge-xs badge-primary indicator-item'></span>
            </div>
          </button>
        </div>
        <div className='dropdown dropdown-end mr-4'>
          <button
            tabIndex={0}
            className='btn btn-ghost btn-circle avatar'
          >
            <div className='w-10 rounded-full'>
              <img
                alt='Tailwind CSS Navbar component'
                src={profileImg}
              />
            </div>
          </button>
          <ul
            tabIndex={0}
            className='menu menu-md dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow'
          >
            <li>
              <Link to='/profile'>Profile</Link>
            </li>
            <li>
              <button onClick={onClickLogout}>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
