import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { assets } from "../assets/assets";


const Navbar = ({student,setShowSidebar}) => {
  return (
    <nav className="fixed-top navbar navbar-expand-md navbar-light px-3 px-md-5 py-3">
      
      <div className="d-flex align-items-center">
        <img src={assets.whiteLogo} alt="logo" className="rounded-circle" style={{ width: "65px", height: "50px" }} />
        <h3 className="company-name ms-2 d-none d-md-inline">Qelem Tech</h3>
      </div>

      
      <div className="flex-grow-1"></div>

      
      <div className="d-flex align-items-center">
        {student.profile.photo ? (
            <img src={student.profile.photo} alt="Profile" className="rounded-circle"
              style={{ width: '40px', height: '40px'}}
            />
          ) : (
            <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
              <span
                className="text-white fw-bold"
                style={{ fontSize: '1rem' }}
              >
                {student.first_name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </span>
            </div>
          )}
        <span className="ms-2 d-none d-md-inline">{`${student.first_name} ${student.last_name}`}</span>
      </div>
       {/* Navbar for mobile with hamburger */}
      <nav className="d-md-none navbar  shadow-sm px-3">
        <button
          className="btn"
          onClick={() => setShowSidebar(true)}
        >
          <i className="bi bi-list fs-2"></i>
        </button>
        
      </nav>
    </nav>
  );
};

export default Navbar;
