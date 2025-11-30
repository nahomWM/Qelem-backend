import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import courseData from "../../assets/data/course_detail.js";
import Page_Title from "../../components/landing/Page_Title.jsx";
import CourseDetails_section from "../../components/landing/course/CourseDetails_section.jsx";



const CourseDetail = () => {
  const { id } = useParams();

  const [detailCourses, setDetailCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setDetailCourses(courseData); //  Load local data
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load course details.");
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-semibold">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  const course_detail = detailCourses.find(
    (c) => Number(c.id) === Number(id)
  );

  if (!course_detail) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Course not found.
      </div>
    );
  }

  return (
    <div>
      <Page_Title subtitle_description={course_detail.description} subtitile={course_detail.name} title="" />
      <CourseDetails_section course_detail={course_detail} />
    </div>
  );
};

export default CourseDetail;
