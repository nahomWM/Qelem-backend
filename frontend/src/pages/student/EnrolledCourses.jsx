// src/pages/student/EnrolledCourses.jsx
import React, { useState } from "react";
import { students } from "../../assets/data/students.js";
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext.jsx";

const EnrolledCourses = () => {
  const { user } = useUser();

  // Find full student data from students.js
  const student = students.find((s) => s.username === user.username);

  const enrolledCourses = student?.applied_courses || [];
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#0b4e4e] mb-4">
        Your Enrolled Courses
      </h1>

      {enrolledCourses.length === 0 ? (
        <p className="text-gray-500">You are not enrolled in any courses yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrolledCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold">{course.course_name}</h3>
              <p className="text-gray-600 mt-1">
                Progress: {course.progress}%
              </p>

              <div className="mt-2 bg-gray-200 w-full h-2 rounded-lg overflow-hidden">
                <div
                  className="h-full bg-[#0b4e4e]"
                  style={{ width: `${course.progress}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between items-center">
                <small className="text-gray-500">
                  Applied: {new Date(course.applied_date).toLocaleDateString()}
                </small>

                <Link to={`/dashboard/student/course/${course.id}`}>
                  <button
                    onClick={() => setSelectedCourse(course.id)}
                    className="bg-[#0b4e4e] text-white px-3 py-1 rounded-lg hover:bg-[#094040] transition"
                  >
                    Resume
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EnrolledCourses;
