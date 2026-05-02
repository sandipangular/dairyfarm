import { Link, NavLink } from "react-router-dom";
import adminMenu from "../../../configuration/sideNavigation.json";
import "./sidenavbar.css";
import { useState } from "react";
const SideNavbar = () => {
const [openMenu, setOpenMenu] = useState(null);

  const toggleSubmenu = (name:any) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  return (
    <ul className="sidenavbarSection">
      {adminMenu.adminMenu.map((item, index) => (
        <li key={index}>

          {item.submenu ? (
            // ── Has submenu ─────────────────────────────────────────
            <>
              <div
                className={`sidenavbarLink ${openMenu === item.name ? "active" : ""}`}
                onClick={() => toggleSubmenu(item.name)}
              >
                <i className={item.icon}></i>
                <span>{item.name}</span>
                <i className={`submenu-arrow ${openMenu === item.name ? "open" : ""}`}>›</i>
              </div>

              {openMenu === item.name && (
                <ul className="submenu">
                  {item.submenu.map((sub, subIndex) => (
                    <li key={subIndex}>
                      <NavLink
                        to={sub.path}
                        className={({ isActive }) =>
                          isActive ? "sidenavbarLink active" : "sidenavbarLink"
                        }
                      >
                        <i className={sub.icon}></i>
                        <span>{sub.name}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            // ── No submenu → normal NavLink ─────────────────────────
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive && item.path !== "#"
                  ? "sidenavbarLink active"
                  : "sidenavbarLink"
              }
            >
              <i className={item.icon}></i>
              {item.name}
            </NavLink>
          )}

        </li>
      ))}
    </ul>
  );
};

export default SideNavbar;
