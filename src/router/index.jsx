import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import PublicRoutes from './PublicRoute';
import PrivateRoutes from './PrivateRoute';
import Layout from '../structure/Layout';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Authentication';

const router = createBrowserRouter([
  {
    element: <App />,
    // errorElement: <h1>404</h1>,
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
                element: (
                  <>
                    <Dashboard />
                  </>
                ),
              },
              {
                path: '/prospect',
                id: 'prospect',
                element: <>Prospect</>,
              },
              {
                path: '/workers',
                id: 'workers',
                element: <>Workers</>,
              },
              {
                path: '/employee',
                id: 'employee',
                element: <>Employee</>,
              },
              {
                path: '/permission',
                id: 'permission',
                element: <>Permission</>,
              },
              {
                path: '/settings',
                id: 'settings',
                element: <>Settings</>,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
