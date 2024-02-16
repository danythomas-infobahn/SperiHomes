import { Navigate, Outlet, useOutletContext } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PermissionRoutes = ({ to }) => {
  const { isLoggedIn } = useSelector(({ auth }) => auth);

  const context = useOutletContext();

  return isLoggedIn ? (
    <Outlet context={context && [...context]} />
  ) : (
    <Navigate to={to ?? '/'} replace />
  );
};

export default PermissionRoutes;
