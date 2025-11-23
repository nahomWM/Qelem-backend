import React, { useState } from 'react'
import OverAllProgress from '../component/OverAllProgress';
import Current_courses from '../component/Current_courses';
import ProgressMarks from '../component/ProgressMarks';



const Progress = ({student, setSelectedCourse}) => {
 const [searchQuery, setSearchQuery] = useState('');
  const filteredCourses = student.applied_courses.filter(course =>
    course.course_name.toLowerCase().includes(searchQuery.toLowerCase())
  ); 

  return (
    <div >

        {/* Progress Overview */}
          <OverAllProgress student={student} />
        <div className="row" >
          {/* Current Courses */}
          <div className="card border-0">
            <div className="card-body">
              <div className="row">
                <Current_courses filteredCourses={filteredCourses} setSelectedCourse={setSelectedCourse} />
                <ProgressMarks filteredCourses={filteredCourses}/>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Progress
