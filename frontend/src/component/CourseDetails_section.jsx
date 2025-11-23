import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { assets } from '../assets/img/assets';
import GLightbox from "glightbox";

import "glightbox/dist/css/glightbox.css";



const CourseDetails_section = ({course_detail }) => {
   const [openId, setOpenId] = useState(null);

    useEffect(() => {
      GLightbox({
        selector: ".glightbox"
      });
    }, []);
  
  const toggleFAQ = (faqId) => {
    setOpenId(openId === faqId ? null : faqId);
   
  };

  return (
    <section id="campus-facilities" className="campus-facilities section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="facilities-tabs" data-aos="fade-up" data-aos-delay="200">
          <div className="tab-content">
            <div className="tab-pane fade show active" id="campus-facilities-academic" role="tabpanel">
              <div className="row gy-4">
                {/* Left Side */}
                <div className="col-md-7" data-aos="fade-right" data-aos-delay="100">
                  <div className="facility-highlight">
                    <div className="facility-slider">
                      <div className="facility-slide position-relative align-self-start" data-aos="fade-up" data-aos-delay="100">
                        <img src={course_detail.image} className="img-fluid" alt={course_detail.name} />

                        {/* Overlay Play Button */}
                        <a href={course_detail.video_link} 
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: "60px",
                            height: "60px",
                            display: "inline-block",
                            zIndex: 10
                          }} 
                          className="overlay_button glightbox pulsating-play-btn">
                          <img src={assets.backend} alt="Play" />
                        </a>
                         <div className="slide-caption">Central Library</div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-lg-6 col-8">
                        <span><i className="bi bi-clock"></i> {course_detail.duration} Years</span>
                        <span><i className="bi bi-people-fill"></i> {course_detail.credit} Credits</span>
                      </div>
                      <div className="col-lg-6 col-8">
                        <Link to={`/register/${course_detail.id}`} className="apply-btn px-5">
                          Apply Now <i className="bi bi-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side */}
                <div className="col-md-5" data-aos="fade-left" data-aos-delay="200">
                  <div className="facility-cards">
                    <div className="facility-card pt-5">
                      <h3>World-class Learning Spaces</h3>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam gravida luctus urna, vel efficitur purus faucibus vitae. Sed interdum ligula eu metus tempor dapibus.</p>

                      <ul className="feature-list">
                        <li><i className="bi bi-check-circle-fill"></i> Modern classrooms with smart technology</li>
                        <li><i className="bi bi-check-circle-fill"></i> Specialized research laboratories</li>
                        <li><i className="bi bi-check-circle-fill"></i> Collaborative study spaces</li>
                        <li><i className="bi bi-check-circle-fill"></i> Advanced technology centers</li>
                      </ul>

                      <h6>Skills You Will Learn</h6>
                      <ul className="skill row">
                        {course_detail.skills.map((skill, index) => (
                          <li key={index} className="col-6"><i className="bi bi-check-circle-fill"></i> {skill}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div id="faq" className="faq col-12">
                <div data-aos="fade-up">
                  <h2>Course Outline</h2>
                  <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>

                <div className="faq-container">
                {course_detail.outline.map((outline) => (
                    <div className="faq-item" key={outline.id}>
                    <h3
                        onClick={() => toggleFAQ(outline.id)}
                        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    >
                        {outline.term}
                       
                        <i className={`bi bi-chevron-right ${openId === outline.id ? "rotate" : ""}`}></i>
                    </h3>
                   
                    {openId === outline.id && (
                        
                        <div className="faq-content">
                        
                        <p>{outline.content}</p>
                        </div>
                    )}
                    </div>
                ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center">
          <Link to={`/register/${course_detail.id}`} className="apply-btn-lg link">
            Apply Now <i className="bi bi-arrow-right"></i>
          </Link>
        </p>
      </div>
    </section>
  );
};

export default CourseDetails_section;
