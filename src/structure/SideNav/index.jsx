import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import DefaultMenu from './components/DefaultMenu';
import '../../design/scss/common.scss';
import '../../design/scss/sidebar.scss';
import logo from '../../assets/images/logo-dark-green.svg';
import mobIcon from '../../assets/images/logo-icon.svg';
import darkModeIcon from '../../assets/images/icon-darktoggle.svg';
import dashboardIcon from '../../assets/images/icon-dashboard.svg';
import prospectIcon from '../../assets/images/icon-prospect.svg';
import workerIcon from '../../assets/images/icon-workers.svg';
import settingsIcon from '../../assets/images/icon-settings.svg';

function SideNav() {
  const { pathname } = useLocation();
  const [expand, setExpand] = useState(false);

  const menus = [
    {
      menu: 'Dashboard',
      isDefaultMenu: true,
      to: '/dashboard',
      icon: dashboardIcon,
      hasPermission: true,
    },
    {
      menu: 'Prospect',
      isDefaultMenu: true,
      to: '/prospect',
      icon: prospectIcon,
      hasPermission: true,
    },
    {
      menu: 'Workers',
      isDefaultMenu: true,
      to: '/workers',
      icon: workerIcon,
      hasPermission: true,
    },
    {
      menu: 'User Management',
      isDefaultMenu: true,
      hasPermission: true,
      isOpen: false,
      subMenus: [
        {
          menu: 'Employee',
          to: '/employee',
          hasPermission: true,
        },
        {
          menu: 'Permission',
          to: '/permission',
          hasPermission: true,
        },
      ],
      icon: workerIcon,
    },

    {
      menu: 'Settings',
      isDefaultMenu: true,
      icon: settingsIcon,
      hasPermission: true,
      isOpen: false,
      subMenus: [
        {
          menu: 'Worker Type',
          to: '/workers-type',
          hasPermission: true,
        },
      ],
    },
  ];

  const [menuState, setMenuState] = useState(menus);

  useEffect(() => {
    setMenuState(
      menuState.map((e) => ({
        ...e,
        isOpen:
          e?.subMenus && e.subMenus.some((eS) => eS?.to === pathname)
            ? true
            : e?.isOpen,
      })),
    );
  }, [pathname]);

  useEffect(() => {
    if (menuState.some((e) => e?.isOpen)) setExpand(true);
  }, [menuState]);

  const toggleCollapse = (menu) => {
    setMenuState(
      menuState.map((e) => ({
        ...e,
        isOpen: e.menu === menu ? !e.isOpen : e.isOpen,
      })),
    );
  };

  return (
    <div className={expand ? 'sidebar show' : 'sidebar'}>
      <div className="logoWrp">
        <a href="# " className="logo">
          <img src={logo} alt="dashboard" className="dt-logo" />
          <img src={mobIcon} alt="dashboard" className="mb-logo" />
        </a>
      </div>

      <div className="menuWrp">
        <ul className="menu">
          {menuState
            .filter((e) => e.hasPermission === true)
            .map(({ menu, subMenus, to, isDefaultMenu, icon, isOpen }) => {
              if (isDefaultMenu)
                return (
                  <DefaultMenu
                    menu={menu}
                    subMenus={subMenus}
                    to={to}
                    key={menu}
                    icon={icon}
                    isOpen={isOpen}
                    toggleCollapse={toggleCollapse}
                  />
                );
              return null;
            })}

          <li className="menu-link">
            <a href="# " className="link darkmode-toggle">
              <span className="ico">
                <img src={darkModeIcon} alt="darkmode" />
              </span>
              <span className="txt">Dark Mode</span>
              <span className="toggleSwitch">
                <span className="togglerCheckbox">
                  <input type="checkbox" name="toggleD" id="toggleD" />
                  <label htmlFor="toggleD" className="checkLabel" />
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
      <div className="toggleDark" />
    </div>
  );
}

export default SideNav;
