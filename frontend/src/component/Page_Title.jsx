import React from 'react'

const Page_Title = ({bgimage , title , description}) => {
  return (
    <div>
      
    <div className="page-title dark-background" style={{ backgroundImage: `url(${bgimage})`}}>
      <div className="container position-relative">
        <h1>{title}</h1>
        <p>{description}</p>
        
      </div>
    </div>
    </div>
  )
}

export default Page_Title
