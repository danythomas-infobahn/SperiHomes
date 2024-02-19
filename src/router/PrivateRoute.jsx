import { Navigate, Outlet } from 'react-router-dom';
import useAuthReducer from '../store-new/AuthReducer';

function PrivateRoutes() {
  const isLoggedIn = useAuthReducer((state) => state.isLoggedIn);

  return isLoggedIn ? <Outlet /> : <Navigate to="/" />;
}

export default PrivateRoutes;
