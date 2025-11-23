import React from 'react'
import {fetured_courses} from '../assets/course'
import { Link } from 'react-router-dom'


const Featured_courses = () => { // for api you can just recive {fetured_courses} prop set from course.jsx
  return (
    <div>
        
    <section id="academics" class="academics section">

      <div class="container" data-aos="fade-up" data-aos-delay="100">

      <div className="featured-program-wrapper" data-aos="fade-up">
          <div className="row">
            <div className="col-12">
              <div className="section-heading text-center mb-4">
                <h2>Featured Courses</h2>
                <p>Our most sought-after academic offering</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-10 mx-auto">
              {
               fetured_courses.map((course)=> {
                return (

                <div className="featured-program-card">
                <div className="row align-items-center">
                  <div className="col-lg-5 mb-4 mb-lg-0" data-aos="fade-right" data-aos-delay="100">
                    <div className="featured-program-image">
                      <img src={course.image} alt="Artificial Intelligence Program" className="img-fluid" />
                      <div className="program-label">
                        <span>Featured</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-7" data-aos="fade-left" data-aos-delay="200">
                    <div className="featured-program-content">
                      <h3>{course.title}</h3>
                      <p>{course.descreption}</p>

                      <div className="program-highlights">
                        <div className="highlight">
                          <div className="highlight-icon">
                            <i className="bi bi-clock"></i>
                          </div>
                          <div className="highlight-info">
                            <h4>Duration</h4>
                            <p>{course.duration}</p>
                          </div>
                        </div>

                         <div className="highlight">
                          <div className="highlight-icon">
                            <i className="bi bi-graph-up-arrow"></i>
                          </div>
                          <div className="highlight-info">
                            <h4>Certification</h4>
                            <p>{course.certification}</p>
                          </div>
                        </div>
                        
                        <div className="highlight">
                          <div className="highlight-icon">
                            <i className="bi bi-graph-up-arrow"></i>
                          </div>
                          <div className="highlight-info">
                            <h4>Employment Rate</h4>
                            <p>{course.employment_rate}</p>
                          </div>
                        </div>
                      </div>

                      <div className="featured-program-action">
                        <Link to="#" className="btn-apply link">Apply Now</Link>
                        <Link to="#" className="btn-details link">Program Details</Link>
                      
                      </div>
                    </div>
                  </div>
                </div>
              </div>
                )
               })
              }
          
            </div>
          </div>
        </div>
        </div>
    </section>
  </div>
  )
}

export default Featured_courses
