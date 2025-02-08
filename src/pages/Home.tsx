const Home = () => {
  return (
    <div className='flex h-screen flex-col items-center justify-center'>
      <h1 className='text-3xl font-bold'>Welcome to QueueTopia</h1>
      <div className='mt-4 flex w-84 flex-row justify-between'>
        <a
          href='/login'
          className='btn btn-primary w-[48%]'
        >
          Login
        </a>
        <a
          href='/register'
          className='btn btn-neutral w-[48%]'
        >
          Register
        </a>
      </div>
    </div>
  );
};

export default Home;
