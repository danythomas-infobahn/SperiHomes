import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import PublicRoutes from './PublicRoute';
import PrivateRoutes from './PrivateRoute';
import Layout from '../structure/Layout';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Authentication';
import Prospects from '../pages/Prospects';
import ChangePassword from '../pages/ChangePassword';

const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <h1>404</h1>,
    children: [
      {
        element: <PublicRoutes />,
        children: [{ path: '/', element: <Login /> }],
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
                element: (
                  <Prospects title="Prospect List" buttonText="Create Lead" />
                ),
              },
              {
                path: '/workers',
                id: 'workers',
                element: (
                  <Prospects title="Workers List" buttonText="Add Worker" />
                ),
              },
              {
                path: '/employee',
                id: 'employee',
                element: <h1>Employee</h1>,
              },
              {
                path: '/permission',
                id: 'permission',
                element: <h1>Permission</h1>,
              },
              {
                path: '/settings',
                id: 'settings',
                element: <h1>Settings</h1>,
              },
              {
                path: '/userprofile',
                id: 'userprofile',
                element: <h1>user Profile</h1>,
              },
              {
                path: '/change-password',
                id: 'change-password',
                element: <ChangePassword />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
