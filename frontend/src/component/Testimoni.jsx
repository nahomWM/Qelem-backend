import React from 'react'
import testimonies from '../assets/testimonials.js'

const Testimoni = () => {
  return (
    <div>
       
    <section id="testimonials" className="testimonials section">

     
      <div className="container section-title" data-aos="fade-up">
        <h2>Testimonials</h2>
        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      </div>

      <div className="container">

        <div className="testimonial-masonry">

        {
          testimonies.map((testimonie) => {

            return (
            
            <div key={testimonie.id} className={"testimonial-item " + testimonie.style} data-aos="fade-up">
                <div className="testimonial-content">
                <div className="quote-pattern">
                    <i className="bi bi-quote"></i>
                </div>
                <p>{testimonie.comment}</p>
                <div className="client-info">
                    <div className="client-image">
                    <img src={testimonie.image} alt="Client" />
                    </div>
                    <div className="client-details">
                    <h3>{testimonie.name}</h3>
                    <span className="position">{testimonie.position}</span>
                    </div>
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

export default Testimoni
