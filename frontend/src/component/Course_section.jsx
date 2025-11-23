import React, { useState } from 'react'
import course from '../assets/course.js'
import { Link } from 'react-router-dom'

const Course_section = () => { // for api you can just recive {course} prop set from course
  
  const [courseType,setcourseType] = useState('all')

  const visibleCourse = {}

  return (
    <div>

    <section id="featured-programs" className="featured-programs section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
          <ul className="program-filters isotope-filters" data-aos="fade-up" data-aos-delay="100">
            <li onClick={()=> setcourseType("all")} className={courseType == "all" ? "filter-active" : ""}>All Programs</li>
            <li onClick={()=> setcourseType("website")} className={courseType == "website" ? "filter-active" : ""}>Web Development</li>
            
          </ul>
        
        <div className="row g-4 isotope-container ">
            
            
       

          {
            course.map((course) => {
              if(course.type == courseType || courseType == "all") {
              return (
                
                  <div key={course.id} className="col-lg-4 isotope-item p-md-4" data-aos="zoom-in" data-aos-delay="100">
                    <div className="program-item">
                      <div className="program-badge">{course.duration}</div>
                      <div className="row g-0">
                        <div className="">
                          <div className="program-image-wrapper">
                            <img src={course.image} className="img-fluid" alt="Program" />
                          </div>
                        </div>
                        <div className="">
                          <div className="program-content">
                            <h3>{course.title}</h3>
                            <div className="program-highlights">
                              <span><i className="bi bi-clock"></i>{course.duration}</span>
                              <span><i className="bi bi-people-fill"></i> 120 Credits</span>
                              <span><i className="bi bi-calendar3"></i> Fall &amp; Spring</span>
                            </div>
                            <p>{course.description}</p>
                            
                            <div className="row">
                              <div className="col-6"><Link to={`/coursedetail/${course.id}`} className="program-btn"><span>Learn More</span><i className="bi bi-arrow-right"></i></Link></div>
                              <div className="col-6 "><Link to={`/register/${course.id}`} className="apply-btn">Apply Now <i className="bi bi-arrow-right"></i> </Link></div>
                            </div>
                            
                            
                          </div>
                        </div>
                      </div>
                    </div>
                 
                </div>
                  )
                }
                })
              }
              </div>
              
            </div>
          </div>
      </section>

    </div>
  )
}

export default Course_section
