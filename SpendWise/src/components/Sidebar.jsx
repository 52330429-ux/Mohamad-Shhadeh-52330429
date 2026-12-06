

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  ChartPie,
  UserRound,
  LogOut
} from "lucide-react";

function Sidebar({ onLogout }) {
  const links = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/expenses", label: "Expenses", icon: Wallet },
    { to: "/reports", label: "Reports", icon: ChartPie },
    { to: "/profile", label: "Profile", icon: UserRound }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-symbol">$</span>
        <span>SpendWise</span>
      </div>

      <p className="sidebar-caption">PERSONAL FINANCE</p>

      <nav className="sidebar-nav">
        {links.map(link => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-button" onClick={onLogout}>
          <LogOut size={18} />
          Logout
        </button>

        <p>Track smarter. Spend wiser.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
