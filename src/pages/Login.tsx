import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging in with:', email, password);

    // Example: Redirect after login
    navigate('/');
  };

  return (
    <div className='flex h-screen items-center justify-center bg-gray-100'>
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-md'>
        <h2 className='text-center text-2xl font-bold'>Login</h2>
        <form
          className='mt-4'
          onSubmit={handleSubmit}
        >
          <label className='block'>
            <span className='text-gray-700'>Email</span>
            <input
              type='email'
              className='mt-1 block w-full rounded border p-2'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className='mt-3 block'>
            <span className='text-gray-700'>Password</span>
            <input
              type='password'
              className='mt-1 block w-full rounded border p-2'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button
            type='submit'
            className='mt-4 w-full rounded bg-blue-500 py-2 text-white hover:bg-blue-600'
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
