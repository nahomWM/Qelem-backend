import React, { useEffect, useState } from 'react'
import Page_Title from '../component/Page_Title'

import { assets } from '../assets/img/assets'
import Event_detail from '../component/Event_details'

const Event = () => {
  const [events, setEvents] = useState(null)
 
    useEffect(()=>{
      fetch('http://localhost:5000/events')
      .then((res)=> res.json())
      .then((data)=> setEvents(data))
      .catch((error)=> console.log(error));
      
      
    }, [])

  return (
    <div>
      <Page_Title bgimage={assets.bgaboutus} title={"Events"} description={"Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages."} />
      {events && <Event_detail events={events}/>}  
    </div>
  )
}

export default Event
