import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className='flex h-screen flex-col items-center justify-center text-center'>
      <h1 className='text-error text-4xl font-bold'>404 | Page Not Found</h1>
      <p className='mt-2'>Oops! The page you're looking for doesn't exist.</p>
      <Link
        to='/'
        className='btn btn-error mt-4'
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
