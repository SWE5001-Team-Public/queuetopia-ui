import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Register user

    // Example: Redirect after register
    navigate('/login?registered=true');
  };

  return (
    <div className='flex h-screen items-center justify-center bg-gray-100'>
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-md'>
        <h2 className='text-center text-2xl font-bold uppercase'>Register</h2>
        <form
          className='mt-4'
          onSubmit={handleSubmit}
        >
          <div className='mb-4 flex-row'>
            <label className='input input-bordered validator flex w-full items-center gap-2'>
              First Name:{' '}
              <input
                type='text'
                className='grow'
                placeholder='Jane'
                required
              />
            </label>
          </div>

          <div className='mb-4 flex-row'>
            <label className='input input-bordered validator flex w-full items-center gap-2'>
              Last Name:{' '}
              <input
                type='text'
                className='grow'
                placeholder='Tan'
                required
              />
            </label>
          </div>

          <div className='mb-4'>
            <label className='input validator w-full'>
              Email:{' '}
              <input
                type='email'
                placeholder='abc@xyz.com'
                value={email}
                onChange={(e) => {
                  e.preventDefault();
                  setEmail(e.target.value);
                }}
                required
              />
            </label>
            <div className='validator-hint hidden'>
              Enter valid email address (e.g. abc@xyz.com)
            </div>
          </div>

          <div>
            <label className='input validator w-full'>
              Password:{' '}
              <input
                type='password'
                placeholder='••••••••'
                minLength={8}
                pattern='(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}'
                title='Must be more than 8 characters, including number, lowercase letter, uppercase letter'
                value={password}
                onChange={(e) => {
                  e.preventDefault();
                  setPassword(e.target.value);
                }}
                required
              />
            </label>
            <p className='validator-hint hidden'>
              Must be more than 8 characters, including
              <br />
              At least one number
              <br />
              At least one lowercase letter
              <br />
              At least one uppercase letter
            </p>
          </div>

          <button
            type='submit'
            className='btn btn-primary mt-4 w-full'
          >
            Register
          </button>

          <div className='mt-4 text-center text-sm'>
            Already have an account?{' '}
            <a
              href='/login'
              className='text-primary hover:underline'
            >
              Sign in
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
