import React from 'react'
import Hero from '../../components/landing/Hero'

import Course_section from '../../components/landing/course/Card_section'
import Testimonial from '../../components/landing/Testimonial'
import Comunity from '../../components/landing/Comunity'
import SectionTitle from '../../components/landing/SectionTitle'
import About_section from '../../components/landing/about/About_section'
import HowItWorks from '../../components/landing/HowItWorks'
import FAQSection from '../../components/landing/FAQSection'
import Course from '../student/Course'
import Courses from './Courses'

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* <About_section /> */}
      <SectionTitle tag="Our Courses" title="Explore our Best Courses" description="  Explore industry-ready programs designed to build real-world skills and shape your future with confidence."/>
      <Course_section />
      <HowItWorks />
      
     
      {/* <SectionTitle tag="Testimonials" title="Get In Touch With Us" description="  Explore industry-ready programs designed to build real-world skills and shape your future with confidence."/> */}
      <Testimonial />
      <FAQSection />
      <Comunity />
    </div>
  )
}

export default Home
