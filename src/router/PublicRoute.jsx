// import { GoogleOAuthProvider } from '@react-oauth/google';
import { Suspense } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

import useAuthReducer from '../store/AuthReducer';

function PublicRoutes() {
  const isLoggedIn = useAuthReducer((state) => state.isLoggedIn);
  // console.log('siteConfig', siteConfig);
  return (
    <Suspense fallback={<div />}>
      {isLoggedIn ? (
        <Navigate to="/dashboard" />
      ) : (
        <div className="outer">
          <Outlet />
        </div>
      )}
    </Suspense>
  );
}

export default PublicRoutes;
