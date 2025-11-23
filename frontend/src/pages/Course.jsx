import React, { useEffect, useState } from 'react'

import Course_section from '../component/Course_section'
import Featured_courses from '../component/Featured_courses'
import Page_Title from '../component/Page_Title'
import { assets } from '../assets/img/assets'


const Course = () => {
  const [course, setCourse] = useState(null)
  const [fetured_courses, setfeturedCourses] = useState(null)

  useEffect(()=>{
    fetch('http://localhost:4000/courses')
    .then((res)=> res.json())
    .then((data)=> setCourse(data))
    .catch((error)=> console.log(error));

     fetch('http://localhost:4000/featured_courses')
    .then((res)=> res.json())
    .then((data)=> setfeturedCourses(data))
    .catch((error)=> console.log(error));
    
  },[])

  console.log(course)


  return (
    <div>
      <Page_Title bgimage={assets.bgaboutus} title={"Our courses"} description={"Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages. Perfect for beginners starting their journey in tech."} />
      {course && <Course_section   course={course}/>}
      {fetured_courses && <Featured_courses fetured_courses={fetured_courses}/>}
     
    </div>
  )
}

export default Course
