import React, { useState } from "react";
import { courses } from "../assets/courseContent";
import CourseSlider from "../component/CourseSlider";
import Course_content from "../component/Course_content";
import { useParams } from "react-router-dom";

const Course = () => {
  const [selected, setSelected] = useState(null);
  const [term, setTerm] = useState("Term 1");
  
  const { course_name } = useParams(); 
  const course = courses[course_name]; // e.g. "frontend" | "backend" | "fullstack"
  const selected_term = course.terms.find((t) => t.term === term);

  // ✅ flatten all subtopics in the current term
  const subTopics = selected_term
    ? selected_term.topics.flatMap((topic) => topic.subTopics)
    : [];

  return (
    <div className="course-page d-flex">
      <div className="slider-section">
       <CourseSlider
          term={term}
          setTerm={setTerm}
          course={course}
          onSelect={setSelected}
          selected={selected}   // ✅ new prop
        />
      </div>

      <div className="content-section flex-grow-1 p-3">
        <Course_content
          selected={selected}
          setSelected={setSelected}
          subTopics={subTopics} // ✅ pass down
        />
      </div>
    </div>
  );
};


export default Course
