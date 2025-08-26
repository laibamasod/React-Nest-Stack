import { useLocation, Navigate, Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { AuthContextType } from '../../types/types';

const RequireAuth = () => {
  const { auth } = useAuth() as AuthContextType;
  const location = useLocation();
  console.log('Auth in RequireAuth:', auth);
  if (auth?.accessToken) {
    return <Outlet />;
  }

  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default RequireAuth;
