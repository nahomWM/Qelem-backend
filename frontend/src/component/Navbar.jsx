import React, { useState } from 'react'
import { assets } from '../assets/img/assets.js'
import { Link } from 'react-router-dom'


const Navbar = ({ onLoginClick }) => {
    
  const [menue, setMenue] = useState('home')
   const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Toggle mobile nav
  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };


  return (
    <div>
          <header id="header" className="  header d-flex align-items-center fixed-top bg-white shadow-md" style={{borderRadius: '5%'}}>
             <div className="nav  container-fluid container-xl position-relative d-flex align-items-center justify-content-between">

            <Link to="/" className="logo d-flex align-items-center ">
              <img src={assets.logo} alt="Principal's Signature"  />
              <h1 className="sitename">Qelem Tech</h1>
            </Link>

            <nav id="navmenu" className={`navmenu ${isMobileOpen ? "mobile-active" : ""}`}>
              <ul>
                
                <li onClick={()=> setMenue('home')}><Link  to='/' className={menue == 'home' ? 'link active' : 'link'}>Home</Link></li>
                <li onClick={()=> setMenue('about')}><Link  to='/about' className={menue == 'about' ? 'link active' : 'link'}>About</Link></li>
                <li onClick={()=> setMenue('course')}><Link  to='/course' className={menue == 'course' ? 'link active' : 'link'}>Course</Link></li>
                <li onClick={()=> setMenue('event')}><Link  to='/event' className={menue == 'event' ? 'link active' : 'link'}>Event</Link></li>
                <li onClick={()=> setMenue('contact')}><Link  to='/contact' className={menue == 'contact' ? 'link active' : 'link'}>Contact</Link></li>
                 
                <h1><Link to="#" onClick={onLoginClick}  className="login-btn px-4" data-bs-toggle="modal" data-bs-target="#loginModal">Login To Portal <i className="bi bi-arrow-right"></i></Link></h1>

              </ul>
             
            </nav>

          
        {/* Mobile Toggle Icon */}
        <i
          className={`text-black mobile-nav-toggle d-xl-none bi ${
            isMobileOpen ? "bi-x" : "bi-list"
          }`}
          onClick={toggleMobileMenu}
        ></i>
      </div>
    </header>
    </div>
  )
}

export default Navbar;