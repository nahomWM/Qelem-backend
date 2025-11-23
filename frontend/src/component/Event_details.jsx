import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import events from '../assets/Event.js'
import { assets } from '../assets/img/assets.js'


const Event_detail = () => { // for api you can just recive {events} prop set from course

  return (
    <div>
    
    <section id="events" className="events section">

      
      
      <div className="container" data-aos="fade-up" data-aos-delay="100">

       

        <div className="row g-4">
          {
            events.map((event) => {

              return(
                <div key={event.id} className="col-lg-12">
                  <div className="row event-card">
                    <div className=" col-lg-7">
                  
                        
                        <div 
                  className="event-card" 
                  style={{ backgroundImage: `url(${event.image})` }}
                >
                  <div className="event-content">
                    <div className="event-tag-2">{event.date.month} - {event.date.day} - {event.date.year}</div>
                    
                    <h3>{event.type}</h3>
                    <p>{event.description}</p>
                    
                    <div className="event-meta">
                      <div className="meta-item">
                        <i className="bi bi-clock"></i>
                        <span>{event.time}</span>
                      </div>
                      <div className="meta-item">
                        <i className="bi bi-geo-alt"></i>
                        <span>Remote (online)</span>
                      </div>
                      <p><i className="bi bi-trophy-fill"></i> {event.prize}</p>
                      <p><i className="bi bi-patch-check-fill"></i> {event.certification}</p>
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit praesentium 
                        commodi debitis odio quaerat in sequi, voluptatum enim vel molestias.
                      </p>
                    </div>

                    <div className="event-actions">
                      <Link to="#" className="apply-btn link">Register Now</Link>
                    </div>
                  </div>
                </div>

                          </div>
                      

                      <div className="col-lg-5 event_image">
                        <img src={event.Image} className="" />
                      </div>

                    </div>
                  
                </div>
             ) })
          }

          

          
         

          

        </div>

       

      </div>

      

    </section>

    </div>
  )
}

export default Event_detail
