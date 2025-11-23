import React, { useState } from 'react'
import { assets } from '../assets/img/assets'
import Page_Title from '../component/Page_Title'

const Contact = () => {

  const [message, setMessage] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
  
      const handleChange = (e) => {
        const { name, value } = e.target;
        setMessage(prev => ({
          ...prev,
          [name]: value
        }));
      };
  
      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('message :', message);
  
        
      }

  return (
    <div>

   <Page_Title bgimage={assets.bgaboutus} title={"Contact Us"} description={"Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages. Perfect for beginners starting their journey in tech."} />
     
     
    <section id="contact" className="contact section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

       
        <div className="row gy-4 mb-5">
          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <div className="contact-info-box">
              <div className="icon-box">
                <i className="bi bi-telegram"></i>
              </div>
              <div className="info-content">
                <h4>Telegram Address</h4>
                <p>@Qelemtech</p>
              </div>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div className="contact-info-box">
              <div className="icon-box">
                <i className="bi bi-envelope"></i>
              </div>
              <div className="info-content">
                <h4>Email Address</h4>
                <p>qeleminfo@example.com</p>
                <p>qelemcontact@gmail.com.com</p>
              </div>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
            <div className="contact-info-box">
              <div className="icon-box">
                <i className="bi bi-telephone-fill"></i>
              </div>
              <div className="info-content">
                <h4>Phonenumber</h4>
                <p>+251-989-05-47-67</p>
                <p>+251-989-05-47-67</p>
                
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="container ">
        <div className="row justify-content-center" data-aos="fade-up" data-aos-delay="300">
          <div className="col-lg-10">
            <div className="contact-form-wrapper">
              <h2 className="text-center mb-4">Get in Touch</h2>

              <form onSubmit={handleSubmit} method="post" className="php-email-form">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-with-icon">
                        <i className="bi bi-person"></i>
                        <input type="text" className="form-control" value={message.name} onChange={handleChange}  name="name" placeholder="First Name" required="" />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-with-icon">
                        <i className="bi bi-envelope"></i>
                        <input type="email" className="form-control"  value={message.email} onChange={handleChange} name="email" placeholder="Email Address" required="" />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="form-group">
                      <div className="input-with-icon">
                        <i className="bi bi-text-left"></i>
                        <input type="text" className="form-control"  value={message.subject} onChange={handleChange} name="subject" placeholder="Subject" required="" />
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-group">
                      <div className="input-with-icon">
                        <i className="bi bi-chat-dots message-icon"></i>
                        <textarea className="form-control"  value={message.message} onChange={handleChange} name="message" placeholder="Write Message..."  required=""></textarea>
                      </div>
                    </div>
                  </div>

                
                  <div className="col-12 text-center">
                    <button type="submit" className="btn btn-primary btn-submit">SEND MESSAGE</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>

      
      

    </section>
    </div>
  )
}

export default Contact
