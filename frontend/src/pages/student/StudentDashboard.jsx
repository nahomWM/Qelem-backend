// src/pages/student/StudentDashboard.jsx
import React from "react";
import { useUser } from "../../context/UserContext";

const StudentDashboard = () => {
  const { studentData } = useUser(); // get full student data from context

  if (!studentData) {
    return (
      <div className="text-center mt-20 text-red-600">
        Student data not found
      </div>
    );
  }

  const enrolledCourses = studentData.applied_courses || [];

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <h1 className="text-2xl font-bold text-[#0b4e4e]">
        Welcome, {studentData.first_name} {studentData.last_name} 👋
      </h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Enrolled Courses</h2>
          <p className="text-gray-600 mt-2 text-3xl font-bold">
            {enrolledCourses.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Completed</h2>
          <p className="text-gray-600 mt-2 text-3xl font-bold">
            {enrolledCourses.filter((c) => c.progress === 100).length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">In Progress</h2>
          <p className="text-gray-600 mt-2 text-3xl font-bold">
            {enrolledCourses.filter((c) => c.progress < 100).length}
          </p>
        </div>
      </div>

      {/* Courses List */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-[#0b4e4e] mb-4">
          Your Courses
        </h2>

        {enrolledCourses.length === 0 ? (
          <p className="text-gray-500">
            You are not enrolled in any courses yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="bg-white p-5 rounded-xl shadow">
                <h3 className="text-lg font-semibold">{course.course_name}</h3>
                <p className="text-gray-600 mt-1">
                  Applied Date: {course.applied_date}
                </p>

                <div className="mt-3 bg-gray-200 w-full h-2 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-[#0b4e4e]"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <p className="mt-1 text-sm text-gray-600">
                  Progress: {course.progress}%
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
