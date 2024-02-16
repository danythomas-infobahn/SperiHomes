import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

const DefaultMenu = ({ menu, subMenus, to, icon }) => {
  const { pathname } = useLocation();
  return !subMenus ? (
    <li className="menu-link">
      <Link to={to ?? '# '} className={`link ${pathname === to && 'active'}`}>
        <span className="ico">
          <img src={icon} alt="" />
        </span>
        <span className="txt">{menu}</span>
      </Link>
    </li>
  ) : (
    <li className="menu-link">
      <a
        className="link submenu collapsed"
        data-bs-toggle="collapse"
        href="#collapseExample"
        role="button"
        aria-expanded="false"
        aria-controls="collapseExample"
      >
        <span className="ico">
          <img src={icon} alt="usr manage" />
        </span>
        <span className="txt">{menu}</span>
      </a>

      {subMenus
        ?.filter((e) => e.hasPermission === true)
        ?.map(({ menu, to }) => (
          <div className="collapse" id="collapseExample">
            <Link to={to} className="link">
              <ul>
                <li>{menu}</li>
              </ul>
            </Link>
          </div>
        ))}
    </li>
  );
};

DefaultMenu.propTypes = {
  menu: PropTypes.string,
  to: PropTypes.string,
  icon: PropTypes.func,
  subMenus: PropTypes.arrayOf(),
};

export default DefaultMenu;
