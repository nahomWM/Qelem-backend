import React, { useEffect, useState } from 'react'
// import "https://fonts.googleapis.com" 
// import "https://fonts.gstatic.com" 
// import "https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Raleway:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" 

// Vendor CSS Files 
import "./assets/vendor/bootstrap/css/bootstrap.min.css"
import "./assets/vendor/bootstrap-icons/bootstrap-icons.css"
import "./assets/vendor/aos/aos.css" 
import "./assets/vendor/swiper/swiper-bundle.min.css" 
import "./assets/vendor/glightbox/css/glightbox.min.css" 


//Vendor JS Files 
import "./assets/vendor/bootstrap/js/bootstrap.bundle.min.js"
import "./assets/vendor/php-email-form/validate.js"
// import "./assets/vendor/aos/aos.js"
import "./assets/vendor/purecounter/purecounter_vanilla.js"
import "./assets/vendor/imagesloaded/imagesloaded.pkgd.min.js"
import "./assets/vendor/isotope-layout/isotope.pkgd.min.js"
import "./assets/vendor/swiper/swiper-bundle.min.js"
import "./assets/vendor/glightbox/js/glightbox.min.js"



import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Course from './pages/Course'
import Event from './pages/Event'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Navbar from './component/Navbar.jsx'

import AOS from 'aos';
import 'aos/dist/aos.css';
import Preloader from './component/Preloader.jsx'
import ScrollTop from './component/ScrollTop.jsx'
import Footer from './component/Footer.jsx'
import Register from './pages/Register.jsx'
import CourseDetail from './pages/CourseDetail.jsx'




const App = () => {

  useEffect(() => {
    AOS.init();
  }, []);

  const [showLogin, setShowLogin] = useState  (false);

  return (
    <div>
      <Preloader />
      <ScrollTop />
      <Navbar onLoginClick={() => setShowLogin(true)} />
      {showLogin && <Login onClose={() => setShowLogin(false)} />}

      <Routes> 

        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/course' element={<Course />}></Route>
        <Route path='/event' element={<Event />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/register/:id' element={<Register />}></Route>
        <Route path='/coursedetail/:id' element={<CourseDetail />}></Route>
        <Route path='/login' element={<Login />}></Route>
        
      </Routes>

      <Footer />

    </div>
  )
}

export default App
