import { createBrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { siteConfig } from '../config';

import App from '../App';
import PublicRoutes from './PublicRoute';
import PrivateRoutes from './PrivateRoute';
import Layout from '../structure/Layout';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Authentication';
import Prospects from '../pages/Prospects';
import ChangePassword from '../pages/ChangePassword';
import Worker from '../pages/worker';
import Employee from '../pages/Employee';
import Profile from '../pages/Profle';
import EditProfile from '../pages/Profle/EditProfile';
import WorkerTypes from '../pages/WorkerType';
import Permission from '../pages/Permission';
import ActivityLog from '../pages/ActivityLog';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';

const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <h1>404</h1>,
    children: [
      {
        element: <PublicRoutes />,
        children: [
          {
            path: '/',
            element: (
              <GoogleOAuthProvider
                clientId={siteConfig?.google_auth_creds?.GOOGLE_CLIENT_ID}
              >
                {' '}
                <Login />{' '}
              </GoogleOAuthProvider>
            ),
          },
          {
            path: '/forgot-password',
            // id: 'forgot-password',
            element: <ForgotPassword />,
          },
          {
            path: '/reset-password/:accessToken',
            // id: 'reset-password',
            element: <ResetPassword />,
          },
        ],
      },
      {
        element: <PrivateRoutes />,
        children: [
          {
            element: <Layout />,
            children: [
              {
                path: '/dashboard',
                id: 'dashboard',
                element: <Dashboard />,
              },
              {
                path: '/prospect',
                id: 'prospect',
                element: <Prospects />,
              },
              {
                path: '/workers',
                id: 'workers',
                element: <Worker />,
              },
              {
                path: '/workers-type',
                id: 'workers-type',
                element: <WorkerTypes />,
              },
              {
                path: '/employee',
                id: 'employee',
                element: <Employee />,
              },
              {
                path: '/permission',
                id: 'permission',
                element: <Permission />,
              },
              {
                path: '/settings',
                id: 'settings',
                element: <h1>Settings</h1>,
              },
              {
                path: '/userprofile',
                id: 'userprofile',
                element: <Profile />,
              },
              {
                path: '/userprofile-edit',
                id: 'userprofile-edit',
                element: <EditProfile />,
              },
              {
                path: '/change-password',
                id: 'change-password',
                element: <ChangePassword />,
              },
              {
                path: '/activity-log',
                id: 'activity-log',
                element: <ActivityLog />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
