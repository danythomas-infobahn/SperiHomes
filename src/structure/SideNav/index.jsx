import { useState } from 'react';
import DefaultMenu from './components/DefaultMenu';
import '../../design/scss/common.scss';
import '../../design/scss/sidebar.scss';
import logo from '../../assets/images/logo-dark-green.svg';
import darkModeIcon from '../../assets/images/icon-darktoggle.svg';
import dashboardIcon from '../../assets/images/icon-dashboard.svg';
import prospectIcon from '../../assets/images/icon-prospect.svg';
import workerIcon from '../../assets/images/icon-workers.svg';
import settingsIcon from '../../assets/images/icon-settings.svg';

function SideNav() {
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
      subMenus: [
        {
          menu: 'Employee',
          to: '/employee',
          hasPermission: true,
        },
        // {
        //   menu: 'Permission',
        //   to: '/permission',
        //   hasPermission: true,
        // },
      ],
      icon: workerIcon,
    },

    {
      menu: 'Settings',
      isDefaultMenu: true,
      icon: settingsIcon,
      hasPermission: true,
      subMenus: [
        {
          menu: 'WorkerTypes',
          to: '/workers-types',
          hasPermission: true,
        },
        // {
        //   menu: 'Permission',
        //   to: '/permission',
        //   hasPermission: true,
        // },
      ],
    },
  ];

  const [menuState, setMenuState] = useState(menus);

  return (
    <div className="sidebar">
      <div className="logoWrp">
        <a href="#" className="logo">
          <img src={logo} alt="dashboard" />
        </a>
      </div>

      <div className="menuWrp">
        <ul className="menu">
          {menuState
            .filter((e) => e.hasPermission === true)
            .map(({ menu, subMenus, to, isDefaultMenu, icon }) => {
              if (isDefaultMenu)
                return (
                  <DefaultMenu
                    menu={menu}
                    subMenus={subMenus}
                    to={to}
                    key={menu}
                    icon={icon}
                  />
                );
            })}

          <li className="menu-link">
            <a href="#" className="link darkmode-toggle">
              <span className="ico">
                <img src={darkModeIcon} alt="darkmode" />
              </span>
              <span className="txt">Dark Mode</span>
              <span className="toggleSwitch">
                <span className="togglerCheckbox">
                  <input type="checkbox" name="toggleD" id="toggleD" />
                  <label for="toggleD" className="checkLabel"></label>
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <div className="toggleDark"></div>
    </div>
  );
}

export default SideNav;
