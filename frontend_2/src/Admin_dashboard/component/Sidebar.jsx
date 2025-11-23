import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link } from "react-router-dom";

const Sidebar = ({handleLogout, showSidebar, setShowSidebar, collapsed, setCollapsed }) => {
  const [menu, setMenu] = useState("home");

  const width = collapsed ? 80 : 250;
  const mobileWidth = showSidebar ? 250 : 0;

  const menuItems = [
    { key: "home", icon: "house-door-fill", label: "Home", link: "/" },
    { key: "course", icon: "mortarboard-fill", label: "Courses", link: "/courses" },
    { key: "Students", icon: "person-fill", label: "Students", link: "/students" },
    { key: "instructor", icon: "people-fill", label: "Instructor", link: "/instructor" },
    { key: "events", icon: "book", label: "Events", link: "/events" },
    { key: "testimonials", icon: "quote", label: "Testimonials", link: "/testimonials" },
    { key: "profile", icon: "person-fill", label: "Profile", link: "/profile" },
    { key: "payment", icon: "credit-card", label: "Payment", link: "/payment" },
  ];

  const currentWidth = window.innerWidth < 768 ? mobileWidth : width;

  return (
    <>
      {/* Sidebar */}
      <div
        className={`sidebar d-flex flex-column vh-100 bg-light fixed-top ${collapsed ? "collapsed" : ""} d-md-flex`}
        style={{
          width: currentWidth,
          zIndex: 1050,
          transition: "width 0.3s ease",
          overflow: "hidden",
        }}
      >
        {/* Close Button (mobile only) */}
        <button
          className="btn align-self-end m-2 d-md-none"
          onClick={() => setShowSidebar(false)}
          aria-label="Close Sidebar"
        >
          <i className="bi bi-x-lg fs-4"></i>
        </button>

        {/* Toggle Button (desktop only) */}
        <button
          className="collapse-btn m-3 align-self-end d-none d-md-block"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle Sidebar"
        >
          {collapsed ? (
            <i className="bi bi-arrow-right"></i>
          ) : (
            <i className="bi bi-arrow-left"></i>
          )}
        </button>

        {/* Menu */}
        <ul className="nav flex-column mt-2">
          {menuItems.map(item => (
            <li
              key={item.key}
              onClick={() => setMenu(item.key)}
              className={`nav-item mb-2 ${menu === item.key ? 'active' : ''}`}
            >
              <Link to={item.link} className="nav-link d-flex align-items-center text-dark">
                <i className={`bi bi-${item.icon} fs-4 text-var-accent`}></i>
                <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>{item.label}</span>
              </Link>
            </li>
          ))}

          {/* Logout */}
          <li className="nav-item mt-auto mb-2">
            <a onClick={()=> handleLogout()} className="nav-link d-flex align-items-center text-danger">
              <i className="bi bi-box-arrow-right fs-4"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Logout</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Overlay for mobile */}
      {showSidebar && (
        <div
          className="overlay d-md-none"
          onClick={() => setShowSidebar(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.3)",
            zIndex: 1040,
          }}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
