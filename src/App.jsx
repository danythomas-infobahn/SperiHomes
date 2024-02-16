import 'react-toastify/dist/ReactToastify.css';

import { Outlet } from 'react-router-dom';

import { ToastContainer, Zoom } from 'react-toastify';

import Toaster from './components/Toaster';

function App() {
  return (
    <>
      <ToastContainer
        closeButton
        transition={Zoom}
        icon={false}
        theme="light"
      />
      <Toaster />

      <Outlet />
    </>
  );
}

export default App;
