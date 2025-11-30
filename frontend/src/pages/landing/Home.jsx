import React from 'react'
import Hero from '../../components/landing/Hero'

import Course_section from '../../components/landing/course/Card_section'
import Testimonial from '../../components/landing/Testimonial'
import Comunity from '../../components/landing/Comunity'
import SectionTitle from '../../components/landing/SectionTitle'
import About_section from '../../components/landing/about/About_section'

const Home = () => {
  return (
    <div>
      <Hero />
      <About_section />
      <SectionTitle />
      <Course_section />
      <Comunity />
      <Testimonial />
    </div>
  )
}

export default Home
