import React from 'react'
import { Link } from 'react-router-dom';

const Current_courses = ({filteredCourses, setSelectedCourse}) => {
  return (
    <div>
      <div className="row">
        {filteredCourses.map(course => (
            <div key={course.id} className="col-12  mb-3">
            <div className="card border h-100">
                <div className="card-body">
                <h5 className="card-title">{course.course_name}</h5>
                <p className="card-text text-muted small mb-2">
                    Instructor: {course.instructor}
                </p>
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="text-muted small">Progress</span>
                    <span className="fw-bold ">{course.progress}%</span>
                </div>
                <div className="progress mb-3" style={{ height: '6px' }}>
                    <div 
                    className="progress-bar bg-success" 
                    style={{ width: `${course.progress}%` }}
                    ></div>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                    Due: {new Date(course.applied_date).toLocaleDateString()}
                    </small>
                    <Link to={`/course/${course.course_name}`}> <button onClick={()=>setSelectedCourse(course.id)} className="btn btn-success btn-sm">
                    Resume
                    </button></Link>
                </div>
                </div>
            </div>
            </div>
        ))}
        </div>
    </div>
  )
}

export default Current_courses
