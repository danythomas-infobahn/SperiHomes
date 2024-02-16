import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header d-flex align-items-center">
      <div className="headerLinks">
        <Link to="/dashboard" className="headerLink active">
          Dashboard
        </Link>
      </div>
    </header>
  );
}

export default Header;
