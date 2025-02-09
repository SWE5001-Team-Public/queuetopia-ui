import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

const RedirectRoute = () => {
  const { user } = useAuth();

  return user ? (
    <Navigate
      to='/profile'
      replace
    />
  ) : (
    <Outlet />
  );
};

export default RedirectRoute;
