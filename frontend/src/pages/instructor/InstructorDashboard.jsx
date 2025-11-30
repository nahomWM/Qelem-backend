import React, { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext";
import { students as users } from "../../assets/data/students";
import { course as courses } from "../../assets/data/course";

const InstructorDashboard = () => {
  const { user } = useUser(); // contains { id, role }

  const [instructor, setInstructor] = useState(null);
  const [assignedCourse, setAssignedCourse] = useState(null);

  // 🚀 Step 1: find instructor using logged-in user ID
  useEffect(() => {
    if (!user) return;

    // ONLY match by ID
    const found = users.find((u) => u.id === user.id);

    if (found && found.role === "instructor") {
      setInstructor(found);
    }
  }, [user]);

  // 🚀 Step 2: get the instructor's assigned course
  useEffect(() => {
    if (!instructor) return;

    const courseId = parseInt(instructor.assigned_course_id);
    const foundCourse = courses.find((c) => c.id === courseId);

    setAssignedCourse(foundCourse || null);
  }, [instructor]);

  console.log(instructor);
  

  // ⛔ User not loaded yet
  if (!user) {
    return <div className="p-6 text-gray-600">Loading...</div>;
  }

  // ❌ Not instructor
  if (user.role !== "instructor") {
    return (
      <div className="p-6 text-red-600 font-semibold">
        Access Denied — You are not an instructor.
      </div>
    );
  }

  // ⛔ Instructor profile not found
  if (!instructor) {
    return (
      <div className="p-6 text-gray-600">
        Instructor profile not found in users.js
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Welcome, {instructor.name}
      </h1>

      {/* Assigned Course */}
      {!assignedCourse ? (
        <p className="text-gray-600 text-lg">
          No course assigned to you yet.
        </p>
      ) : (
        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-2xl font-semibold mb-2">
            {assignedCourse.title}
          </h2>
          <p className="text-gray-600">{assignedCourse.description}</p>
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;
