import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import events from '../assets/Event.js'


const Event_section = () => {  // for api you can just recive {events} prop set from course
  const [showAll , setShowAll] = useState(false)

  const visableEvent = showAll ? events : events.slice(0, 2)
  return (
    <div>
    
    <section id="events" className="events section">

      
      
      <div className="container" data-aos="fade-up" data-aos-delay="100">

       

        <div className="row g-4">
          {
            visableEvent.map((event) => {

              return(
                <div key={event.id} className="col-lg-6">
                  
                  <div className="event-card">
                      <div className="event-date">
                        <span className="month">{event.date.month}</span>
                        <span className="day">{event.date.day}</span>
                        <span className="year">{event.date.year}</span>
                      </div>
                      <div className="event-content">
                        <div className="event-tag academic">{event.name}</div>
                        <h3>{event.type}</h3>
                        <p>{event.description}</p>
                        <div className="event-meta">
                          <div className="meta-item">
                            <i className="bi bi-clock"></i>
                            <span>{event.time}</span>
                          </div>
                          <div className="meta-item">
                            <i className="bi bi-geo-alt"></i>
                            <span>Main Auditorium</span>
                          </div>
                          <p>
                            <i className="bi bi-trophy-fill"></i>{event.prize}
                            <i className="bi bi-patch-check-fill"></i> {event.certification}
                          </p>
                        </div>
                        <div className="event-actions">
                          <Link to="events.html" className="btn-learn-more link">Learn More</Link>
                          <Link to="#" className="btn-calendar link"> Register Now</Link>
                        </div>
                      </div>
                  </div>
                </div>
             ) })
          }

          

          
         

          

        </div>

        <div className="text-center mt-5">
          {
            !showAll ?  <Link to="#" onClick={()=> setShowAll(true)} className="btn-view-all link">View All Events</Link> 
              :  <Link to="#" onClick={()=> setShowAll(false)} className="btn-view-all link">View Less </Link>
          }
         
        </div>

      </div>

      

    </section>

    </div>
  )
}

export default Event_section
