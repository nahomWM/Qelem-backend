// src/pages/student/StudentDashboard.jsx
import React from "react";
import { useUser } from "../../context/UserContext";
import MonthlySalesChart from "../../components/dashboard/common/more/MonthlySalesChart";
import MonthlyTarget from "../../components/dashboard/common/more/MonthlyTarget";
import { studentMetrics , progress } from "../../assets/data/studentMetrics.js";
import MetricsGrid from "../../components/dashboard/common/more/MetricsGrid.jsx";
import Progress from "../../components/dashboard/common/more/Progress.jsx";


const user_stat = [

  {
    name: "Abel Mekonnen",
    enrolled_courses: 2,
    completed_courses: 0,
    courses_inprogress: 2,
    Average_course_progress : "70%",

  }
];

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
      

      <div className="grid grid-cols-12 gap-4 md:gap-6">

          <div className="col-span-12 space-y-6  xl:col-span-7">
            <div className=" py-10 px-5 border-2 rounded-2xl bg-white border-gray-100 col-span-12 space-y-6">
              <h1 className=" text-2xl font-bold text-[#0b4e4e]">
                Welcome, {studentData.first_name} {studentData.last_name} 👋
              </h1>
            </div>
          
            <div className="col-span-12 space-y-6 xl:col-span-6">
              <MetricsGrid metrics={studentMetrics}/>
            </div>
          
          </div>
          <div className="col-span-12 xl:col-span-5">
            <Progress progress={progress}/>
            {/* <MonthlyTarget /> */}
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
