import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Page_Title from "../../components/landing/Page_Title.jsx";
import CourseDetails_section from "../../components/landing/course/CourseDetails_section.jsx";

const CourseDetail = () => {
  const { id } = useParams();

  const [courseDetail, setCourseDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`https://qelem-backend.onrender.com/api/courses/${id}`);
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || "Failed to fetch course details");
        }
        const data = await res.json();
        setCourseDetail(data);
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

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

  if (!courseDetail) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Course not found.
      </div>
    );
  }

  return (
    <div>
      <Page_Title
        subtitle_description={courseDetail.fullDescription || courseDetail.title}
        subtitile={courseDetail.title}
        title=""
      />
      <CourseDetails_section course_detail={courseDetail} />
    </div>
  );
};

export default CourseDetail;
