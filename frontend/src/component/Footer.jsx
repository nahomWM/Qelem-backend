import React from 'react'
import { Link } from 'react-router-dom'



const Footer = () => {
  return (
    <div>
         <footer id="footer" className="footer position-relative dark-background">
            <div className="container footer-top">
            <div className="row gy-4">
                <div className="col-lg-5 col-md-6 footer-about">
                <Link to="index.html" className="logo d-flex align-items-center link">
                    <span className="sitename">Qelem Technologies</span>
                </Link>
                <div className="footer-contact pt-3">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore quam recusandae, veritatis error dolorum voluptatibus molestiae voluptas. </p>
                    
                    <p className="mt-3"><strong>Phone:</strong> <span>+251 9 8905 4767 </span></p>
                    <p><strong>Email:</strong> <span>Qelem@gmail.com</span></p>
                </div>
                <div className="social-links d-flex mt-4">
                    <Link to=""><i className="bi bi-telegram link"></i></Link>
                    <Link to=""><i className="bi bi-youtube link"></i></Link>
                    <Link to=""><i className="bi bi-tiktok link"></i></Link>
                    <Link to=""><i className="bi bi-linkedin link"></i></Link>
                </div>
                </div>

                <div className="col-lg-3 col-md-4 footer-links">
                <h4>Useful Links</h4>
                <ul>
                    <li><Link to="/" className='link'>Home</Link></li>
                    <li><Link to="/about" className='link'>About us</Link></li>
                    <li><Link to="/course" className='link'>Courses</Link></li>
                    <li><Link to="/event" className='link'>Events</Link></li>
                    <li><Link to="/contact" className='link'>Contact</Link></li>
                </ul>
                </div>

                <div className="col-lg-2 col-md-4 footer-links">
                <h4>Our Courses</h4>
                <ul>
                    <li><a href="#" className='link'>FrontEnd Web Development</a></li>
                    <li><a href="#" className='link'>BackEnd Web Development</a></li>
                    <li><a href="#" className='link'>FullStack Web Development</a></li>
                    
                </ul>
                </div>

            
            </div>
            </div>

            <div className="container copyright text-center mt-4">
            <p>© <span>Copyright 2025</span> <strong className="px-1 sitename">Qelem Technologies</strong> <span>All Rights Reserved</span></p>
            
            </div>

        </footer>

       
        
     </div>
  )
}

export default Footer
