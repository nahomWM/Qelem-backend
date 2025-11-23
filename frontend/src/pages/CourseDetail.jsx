import React, { useEffect, useState } from 'react'
import CourseDetails_section from '../component/CourseDetails_section'
import Page_Title from '../component/Page_Title'
import { assets } from '../assets/img/assets'
import { useParams } from 'react-router-dom'
// import detailcourses from '../assets/course_detail';

const CourseDetail = () => {

  const [detailcourses, setdetailcourses] = useState(null)

  useEffect(()=> {
    fetch('http://localhost:3000/detailcourses')
    .then((res)=> res.json())
    .then((data)=> setdetailcourses(data))
    .catch((error)=> console.log(error))
  },[])

  const { id } = useParams()

  if (!detailcourses) return <p>Loading...</p>;

 const course_detail = detailcourses.find(c => parseInt(c.id) === parseInt(id));

  console.log(detailcourses)
  
  return (
    <div>
     <Page_Title bgimage={assets.bgaboutus} title={"Course Detail"}   />
      {course_detail && <CourseDetails_section course_detail={course_detail} />}
    </div>
  )
}

export default CourseDetail
