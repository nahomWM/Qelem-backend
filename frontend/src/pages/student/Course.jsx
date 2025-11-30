import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { courses } from "../../assets/data/courseContent.js";
import CourseSidebar from "./CourseSidebar.jsx";
import CourseContent from "./CourseContent.jsx";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

const Course = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [activeTerm, setActiveTerm] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const courseData = courses.find((c) => String(c.id) === String(id));

    if (courseData) {
      setCourse(courseData);

      const firstTerm = courseData.terms?.[0];
      setActiveTerm(firstTerm);

      if (firstTerm?.topics?.length > 0) {
        setSelectedTopic(firstTerm.topics[0].subTopics[0]);
      }
    }
  }, [id]);

  if (!course) return <div className="p-4">Course not found</div>;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Toggle Arrow (mobile only) */}
      <button
        className="fixed top-20 left-2 z-50 p-2 bg-white shadow-md rounded-md md:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? (
          <ChevronLeftIcon className="w-6 h-6 text-[#0b4e4e]" />
        ) : (
          <ChevronRightIcon className="w-6 h-6 text-[#0b4e4e]" />
        )}
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed top-18 z-40 h-[calc(100%-96px)] w-70 bg-white shadow-md 
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:fixed md:translate-x-0 md:left-[280px] 
        `}
      >
        <CourseSidebar
          course={course}
          activeTerm={activeTerm}
          setActiveTerm={setActiveTerm}
          onSelectTopic={setSelectedTopic}
          selectedTopic={selectedTopic}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 ml-0 md:ml-[280px]">
        <CourseContent
            topic={selectedTopic}
            termTopics={activeTerm?.topics || []}
            onSelectTopic={setSelectedTopic}
          />
      </div>
    </div>
  );
};

export default Course;
