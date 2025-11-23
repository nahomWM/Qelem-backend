import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Current_courses from '../component/Current_courses';
import Search from '../component/Search';
import OverAllProgress from '../component/OverAllProgress';

const Home = ({student , setSelectedCourse}) => {  // Sample data - replace with your actual data
 
 const [searchQuery, setSearchQuery] = useState('');
 
 const filteredCourses = student.applied_courses.filter(course =>
    course.course_name.toLowerCase().includes(searchQuery.toLowerCase())
  );    
 
  
  return (
    <div>
     <div className="home container-fluid  min-vh-100">
      <div className="row mb-5">
        <div className="col-12 col-lg-8 ">
          {/* Personalized Welcome */}
          <div className=" card mb-4 p-3" style={{backgroundColor: "#d9ebe4d6"}}>
            <div className="card-body">
              <h2 className="card-title ">Welcome back, {student.first_name}! 👋</h2>
              <p className="card-text text-muted">
                Keep up the great work! You're making excellent progress in your learning journey.
              </p>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4">
        <OverAllProgress student={student} />
        </div>
      </div>
      
      <div className="row">
        {/* Current Courses */}
        <div className="card border-0">
          <div className="card-body">
            <Search placeholder={"Search for course ..."} title={"Current Courses"} searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
            <Current_courses filteredCourses={filteredCourses} setSelectedCourse={setSelectedCourse} />
          </div>
        </div>
      </div>

        
      </div>
    </div>

    
  )
}

export default Home
