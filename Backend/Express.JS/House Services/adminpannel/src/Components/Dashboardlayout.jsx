
import React, { useState } from "react";
import { Link, useNavigate ,Outlet} from "react-router-dom";
import "./CSS/Dashboardlayout.css";

const AdminLayout = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: "📊" },
    { name: "Enquiries", path: "/enquiries", icon: "📩" },
    { name: "Bookings", path: "/orders", icon: "📅" },
    { name: "Services", path: "/service", icon: "🛠️" },
    { name: "Reviews", path: "/reviews", icon: "⭐" },
    { name: "Customers", path: "/customers", icon: "👥" },
   
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      // Clear authentication here
      navigate("/login");
    }
  };

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className={`admin-sidebar ${open ? "show" : ""}`}>

        <div className="admin-logo">
          <div className="logo-icon">🏠</div>
          <div>
            <h2>Kemptora</h2>
            <span>Admin Panel</span>
          </div>
        </div>

        <div className="sidebar-menu">
          <p className="menu-title">MENU</p>

          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="sidebar-link"
              onClick={() => setOpen(false)}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </div>

        <div className="sidebar-footer">
          <a href="/" target="_blank" rel="noreferrer">
            🌐 Visit Website ↗
          </a>

          <button onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

      </aside>

      {/* Main Section */}
      <div className="admin-main">

        {/* Header */}
        <header className="admin-header">

          <div className="header-left">
            <button
              className="menu-toggle"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>

            <div>
              <h2>Admin Panel</h2>
              <p>Manage your Home Services Website</p>
            </div>
          </div>

          <div className="header-right">
            <span className="notification">🔔</span>

            <div className="admin-user">
              <div className="user-avatar">A</div>
              <div>
                <h4>Admin</h4>
                <span>Administrator</span>
              </div>
            </div>
          </div>

        </header>

        {/* Dynamic Page Content */}
        <main className="admin-content">
          <Outlet/>
        </main>
       
      </div>
    </div>
  );
};

export default AdminLayout;
