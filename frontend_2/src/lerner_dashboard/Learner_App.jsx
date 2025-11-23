import React, { useState } from 'react';

import { Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import Home from './pages/Home';
import Navbar from './component/Navbar';
import Sidebar from './component/Sidebar';
import Course from './pages/Course';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import Certification from './pages/Certification';
import Progress from './pages/Progress';
import Project from './pages/Project';



const Learner_App = ({student, handleLogout}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false); // for mobile toggle
  const [selectedCourse, setSelectedCourse] = useState(1)
  

  
  const sidebarWidth = collapsed ? 80 : 250; // width in px
//   const student = students.find((s) => s.id === 2);
   
console.log(student)
  const s_course = student.applied_courses.find((c) => c.id === parseInt(selectedCourse))
  const [courseType, setCourseType]= useState(s_course.course_name)
  console.log(s_course)

  return (
    <div>
      {/* Navbar */}
      <Navbar student={student} setShowSidebar={setShowSidebar}/>

      {/* Main layout */}
      <div className="d-flex">
        {/* Sidebar */}
        <Sidebar handleLogout={handleLogout} showSidebar={showSidebar} collapsed={collapsed} setCollapsed={setCollapsed}  />

      {/* Main Content */}

      { student &&  <div
          className="flex-grow-1 p-3"
          style={{ marginLeft: sidebarWidth, transition: 'margin-left 0.3s' , marginTop: "100px"}}
        >
          <Routes>
            <Route path="/" element={<Home  setSelectedCourse={setSelectedCourse} student={student}/>} />
            <Route path='/course/:course_name' element={<Course  courseType={courseType}/>} />
            <Route path='/project' element={<Project student={student}/>} />
            <Route path='/progress' element={<Progress setSelectedCourse={setSelectedCourse} student={student}/>} />
            <Route path='/certification' element={<Certification student={student}/>} />
            <Route path='/profile' element={<Profile student={student}/>} />
            <Route path='/payment' element={<Payment student={student}/>} />
          </Routes>
        </div>
        }

      </div>
    </div>
  );
};

export default Learner_App;
