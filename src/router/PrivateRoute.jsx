import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

function PrivateRoutes() {
  const { isLoggedIn } = useSelector(({ login }) => login);

  return isLoggedIn ? <Outlet /> : <Navigate to="/" />;
}

export default PrivateRoutes;
