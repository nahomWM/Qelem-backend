import React from 'react'
import Resgistration from '../component/Resgistration'
import Page_Title from '../component/Page_Title'
import { assets } from '../assets/img/assets'
import { useParams } from 'react-router-dom'
import course from '../assets/course'

const Register = () => {
  const { id } = useParams()
  const fetchedCourse = course.find(c => c.id === parseInt(id));
  return (
    <div>
      <Page_Title bgimage={assets.bgaboutus} title={"Registration"} description={fetchedCourse.title} />
      <Resgistration />
    </div>
  )
}

export default Register
