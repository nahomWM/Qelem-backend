import React, { use, useState } from 'react'
import { Route, Routes } from 'react-router-dom';
import Navbar from './component/Navbar'
import Sidebar from './component/Sidebar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Events from './pages/Events';
import Testimonials from './pages/Testimonials';
import Instructor from './pages/Instructor';
import Profile from './pages/Profile';
import Payment from './pages/Payment';
import Students from './pages/Students';
import { students } from './assets/students';
import './index.css'



const Admin_App = ({user, handleLogout}) => {
    const [showSidebar, setShowSidebar] = useState(false); // for mobile toggle
    const [collapsed, setCollapsed] = useState(false);

      const sidebarWidth = collapsed ? 80 : 250; // width in px
    
  return (

    <div>
       {/* Navbar */}
      <Navbar user={user} setShowSidebar={setShowSidebar}/>

      {/* Main layout */}
      <div className="d-flex">
        {/* Sidebar */}
        <Sidebar handleLogout={handleLogout} showSidebar={showSidebar} collapsed={collapsed} setCollapsed={setCollapsed} />
        
        
        { user &&  <div
          className="flex-grow-1 p-3"
          style={{ marginLeft: sidebarWidth, transition: 'margin-left 0.3s' , marginTop: "100px"}}
        >
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path='/courses' element={<Courses/>} />
             <Route path='/students' element={<Students students={students}/>} />
            <Route path='/events' element={<Events/>} />
            <Route path='/testimonials' element={<Testimonials/>} />
            <Route path='/instructor' element={<Instructor/>} />
            <Route path='/profile' element={<Profile admin={user}/>} />
            <Route path='/payment' element={<Payment />} />
          </Routes>
        </div>
        }

      
        </div>
    </div>
  )
}

export default Admin_App
