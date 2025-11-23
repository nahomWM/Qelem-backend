import React, { useEffect, useState } from 'react'
import Hero from '../component/Hero'
import About_section from '../component/About_section'
import Course_section from '../component/Course_section'
import Testimoni from '../component/Testimoni'
import Event_section from '../component/Event_section'
import Login from './Login'


const Home = () => {

    const [course, setCourse] = useState(null)
    const [events, setEvents] = useState(null)

    useEffect(()=>{
      fetch('http://localhost:4000/courses')
      .then((res)=> res.json())
      .then((data)=> setCourse(data))
      .catch((error)=> console.log(error));
  
       fetch('http://localhost:5000/events')
      .then((res)=> res.json())
      .then((data)=> setEvents(data))
      .catch((error)=> console.log(error));
      
      
    },[])

  return (
    <div>
   
      <Hero />
      <About_section />

       <div className="courseheader container section-title" data-aos="fade-up">
        <h2>Our Programs</h2>
        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      </div>

      {course && <Course_section   course={course}/>}
      <Testimoni />
      {events && <Event_section events={events}/>}
      <Login />
     
    </div>
  )
}

export default Home
