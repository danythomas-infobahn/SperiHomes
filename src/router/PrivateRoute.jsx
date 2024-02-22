import { Navigate, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import useAuthReducer from '../store/AuthReducer';

function PrivateRoutes() {
  const isLoggedIn = useAuthReducer((state) => state.isLoggedIn);
  const getUserProfile = useAuthReducer((state) => state.getUserProfile);
  // const isProfileFetchLoading = useAuthReducer(
  //   (state) => state.isProfileFetchLoading,
  // );

  useEffect(() => {
    getUserProfile();
  }, []);

  // if (isProfileFetchLoading) return <div>loading...</div>;

  return isLoggedIn ? <Outlet /> : <Navigate to="/" />;
}

export default PrivateRoutes;
