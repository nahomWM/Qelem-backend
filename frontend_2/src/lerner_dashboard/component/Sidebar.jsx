import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link } from "react-router-dom";

const Sidebar = ({handleLogout, showSidebar,setShowSidebar, collapsed, setCollapsed }) => {
  const [menu, setMenu] = useState("home");
 
  const width = collapsed ? 80 : 250 
  const moble_width = showSidebar ? 250: 0; // dynamic width

  return (
    <>
      
      {/* Sidebar */}
      <div
        className={`sidebar d-flex flex-column vh-100 bg-light fixed-top 
          ${collapsed ? "collapsed" : ""}  d-md-flex`}
        style={{
          width: width ? width : 0,  // ✅ remove space when hidden
          zIndex: 1050,
          transition: "width 0.3s ease",   // ✅ smooth animation
          // overflow: "hidden"               // ✅ hide content when width=0
        }}
      >
        {/* Close Button (mobile only) */}
        <button
          className="btn align-self-end m-2 d-md-none"
          onClick={() => setShowSidebar(false)}
        >
          <i className="bi bi-x-lg fs-4"></i>
        </button>

        {/* Toggle Button (desktop only) */}
        <button
          className="collapse-btn m-3 align-self-end d-none d-md-block"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <i className="bi bi-arrow-right"></i>
          ) : (
            <i className="bi bi-arrow-left"></i>
          )}
        </button>

        {/* Menu */}
        <ul className="nav flex-column mt-2">
          <li
            onClick={() => setMenu("home")}
            className={menu === "home" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-house-door-fill fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Home</span>
            </Link>
          </li>

          <li
            onClick={() => setMenu("course")}
            className={menu === "course" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/course/frontend" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-mortarboard-fill fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Course</span>
            </Link>
          </li>

          <li
            onClick={() => setMenu("project")}
            className={menu === "project" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/project" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-journal-bookmark-fill fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Project</span>
            </Link>
          </li>

          <li
            onClick={() => setMenu("progress")}
            className={menu === "progress" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/progress" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-graph-up-arrow fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Progress</span>
            </Link>
          </li>

          <li
            onClick={() => setMenu("certification")}
            className={menu === "certification" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/certification" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-patch-check-fill fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Certification</span>
            </Link>
          </li>

          <li
            onClick={() => setMenu("profile")}
            className={menu === "profile" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/profile" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-person-fill fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Profile</span>
            </Link>
          </li>

          <li
            onClick={() => setMenu("payment")}
            className={menu === "payment" ? "active nav-item mb-2" : "nav-item mb-2"}
          >
            <Link to="/payment" className="nav-link d-flex align-items-center text-dark">
              <i className="bi bi-credit-card fs-4 text-var-accent"></i>
              <span className={`ms-3 ${collapsed ? "d-none" : "d-inline"}`}>Payment</span>
            </Link>
          </li>

          <li  className="nav-item mt-auto mb-2">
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
