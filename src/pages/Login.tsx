import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '@/actions/account.action';
import { useAccountStore } from '@/store';
import { isEmpty } from 'lodash';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const user = useAccountStore((state) => state.user);
  useEffect(() => {
    if (!isEmpty(user)) {
      navigate('/profile');
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await login(email, password);

    const accountStore = useAccountStore.getState();
    if (result && !isEmpty(accountStore.user)) {
      toast.success('Login successful');
    } else {
      toast.error(accountStore.error ?? 'An unexpected error has occured. Please try again.');
    }
  };

  return (
    <div className='flex h-screen items-center justify-center bg-gray-100'>
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-md'>
        <h2 className='text-center text-2xl font-bold uppercase'>Login</h2>
        <form
          className='mt-4'
          onSubmit={handleSubmit}
        >
          <div className='mb-4'>
            <label className='input validator w-full'>
              <svg
                className='h-[1em] opacity-50'
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
              >
                <g
                  strokeLinejoin='round'
                  strokeLinecap='round'
                  strokeWidth='2.5'
                  fill='none'
                  stroke='currentColor'
                >
                  <rect
                    width='20'
                    height='16'
                    x='2'
                    y='4'
                    rx='2'
                  ></rect>
                  <path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'></path>
                </g>
              </svg>
              <input
                type='email'
                placeholder='Email'
                value={email}
                onChange={(e) => {
                  e.preventDefault();
                  setEmail(e.target.value);
                }}
                required
              />
            </label>
            <div className='validator-hint hidden'>Enter valid email address</div>
          </div>

          <div>
            <label className='input w-full'>
              <svg
                className='h-[1em] opacity-50'
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
              >
                <g
                  strokeLinejoin='round'
                  strokeLinecap='round'
                  strokeWidth='2.5'
                  fill='none'
                  stroke='currentColor'
                >
                  <path d='M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z'></path>
                  <circle
                    cx='16.5'
                    cy='7.5'
                    r='.5'
                    fill='currentColor'
                  ></circle>
                </g>
              </svg>
              <input
                type='password'
                placeholder='Password'
                value={password}
                onChange={(e) => {
                  e.preventDefault();
                  setPassword(e.target.value);
                }}
                required
              />
            </label>
          </div>

          <button
            type='submit'
            className='btn btn-primary mt-4 w-full'
          >
            Login
          </button>

          <div className='mt-4 text-center text-sm'>
            Don't have an account?{' '}
            <a
              href='/register'
              className='text-primary hover:underline'
            >
              Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
