import React from 'react'
import video from '../assets/video-3.mp4'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div>
    
    <section id="hero" className="hero section dark-background">
     
      <div className="hero-container bg-white">
        
       {/* <video autoPlay muted loop playsInline className="video-background">
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
       </video> */}

      {/* <div className="overlay"></div> */}
        <div className="container text-gray-800">
          <div className="row align-items-center">
            <div className="col-lg-7" data-aos="zoom-out" data-aos-delay="100">
              <div className="hero-content">
                <h1 className='text-red-400'>Empowering Futures Through Education</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae diam ornare, imperdiet est eget, pretium augue. Nullam auctor felis in nibh gravida, eu viverra risus egestas.</p>
                <div className="cta-buttons">
                  <Link to="course" className="btn-primary link">Start Your Journey</Link>
                 
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>


      <div class="event-ticker">
        <div class="container">
          <div class="row gy-4">
            <div class="col-md-6 col-xl-4 col-12 ticker-item">
              <span class="date">FEB 15</span>
              <span class="title">FrontEnd Hackathon</span>
              <a href="#" class="btn-register">Register</a>
            </div>
            <div class="col-md-6 col-12 col-xl-4  ticker-item">
              <span class="date">MAR 10</span>
              <span class="title">FullStack Hackathon</span>
              <a href="#" class="btn-register">Register</a>
            </div>
           
          </div>
        </div>
      </div>  
    </section>

    
  </div>
  )
}

export default Hero
