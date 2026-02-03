import React, { useEffect, useState } from "react";
import Page_Title from "../../components/landing/Page_Title";
import Course_section from "../../components/landing/course/Card_section";

const Courses = () => {

 console.log("hi");
  return (
    <div>
      
      <Page_Title description={"about"} title={"Courses"} />
      <Course_section  />
      
    </div>
  );
};

export default Courses;
