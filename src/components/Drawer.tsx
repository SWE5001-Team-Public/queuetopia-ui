import { Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { useAccountStore } from '@/store';

const Hamburger = () => {
  return (
    <label
      htmlFor='my-drawer'
      className='btn btn-square btn-ghost'
    >
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        className='inline-block h-5 w-5 stroke-current'
      >
        {' '}
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          d='M4 6h16M4 12h16M4 18h16'
        ></path>{' '}
      </svg>
    </label>
  );
};

interface DrawerProps {
  content: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({ content }) => {
  const user = useAccountStore.getState().user;

  return (
    <div className='drawer'>
      <input
        id='my-drawer'
        type='checkbox'
        className='drawer-toggle'
      />
      <div className='drawer-content'>
        <Navbar menuIcon={Hamburger()} />
        {content}
      </div>
      <div className='drawer-side z-100'>
        <label
          htmlFor='my-drawer'
          aria-label='close sidebar'
          className='drawer-overlay'
        ></label>
        <ul className='menu bg-base-200 text-base-content min-h-full w-80 p-4'>
          {['ADMINISTRATOR', 'BUSINESS_OWNER'].includes(user?.role ?? '') && (
            <li>
              <Link to='/company/manage'>Manage Companies</Link>
            </li>
          )}
          {user?.role === 'EMPLOYEE' && (
            <li>
              <Link to={`/company/C${user?.companyId}/store/manage`}>Manage Queue</Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};
