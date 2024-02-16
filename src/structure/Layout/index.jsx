import { Outlet } from 'react-router';

function Layout() {
  const showUserprofile = true;

  return (
    <>
      <div className={`profile-overlay ${showUserprofile ? 'show' : ''}`} />
      <div className="page-wrap">
        <div className="page-container">
          <Outlet />
        </div>
        <div className="overlay" />
      </div>
    </>
  );
}

export default Layout;
