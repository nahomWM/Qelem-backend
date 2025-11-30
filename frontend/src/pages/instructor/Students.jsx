import React, { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext";
import { students as users } from "../../assets/data/students";
import { course as courses } from "../../assets/data/course";
import { courseStudents } from "../../assets/data/courseStudents"; // <-- students per course

const Students = () => {
  const { user } = useUser(); // logged-in user

  const [instructor, setInstructor] = useState(null);
  const [assignedCourse, setAssignedCourse] = useState(null);
  const [studentsList, setStudentsList] = useState([]);

  // STEP 1 — Match instructor by ID from users.js
  useEffect(() => {
    if (!user) return;

    const found = users.find((u) => u.id === user.id);

    // Only check if instructor
    if (found && user.role === "instructor") {
      setInstructor(found);
    }
  }, [user]);

  // STEP 2 — Get assigned course
  useEffect(() => {
    if (!instructor) return;

    const courseId = parseInt(instructor.assigned_course_id);
    const foundCourse = courses.find((c) => c.id === courseId);

    setAssignedCourse(foundCourse || null);

    // Load students of this specific course ID
    setStudentsList(courseStudents[courseId] || []);
  }, [instructor]);

  // LOADING
  if (!user) {
    return <div className="p-6 text-gray-600">Loading...</div>;
  }

  // NOT INSTRUCTOR
  if (user.role !== "instructor") {
    return (
      <div className="p-6 text-red-600 font-semibold">
        Access Denied — Only instructors can view students.
      </div>
    );
  }

  // INSTRUCTOR NOT FOUND
  if (!instructor) {
    return (
      <div className="p-6 text-gray-600">
        Instructor profile not found.
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Students List</h1>

      {/* Assigned Course Info */}
      {assignedCourse ? (
        <div className="mb-6 bg-white p-5 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            Course: {assignedCourse.title}
          </h2>
          <p className="text-gray-600">{assignedCourse.description}</p>
        </div>
      ) : (
        <p>No course assigned.</p>
      )}

      {/* Students Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">
          Students Enrolled in This Course
        </h3>

        {studentsList.length === 0 ? (
          <p className="text-gray-500">No students enrolled yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Phone</th>
                </tr>
              </thead>

              <tbody>
                {studentsList.map((s, i) => (
                  <tr
                    key={s.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4">{i + 1}</td>
                    <td className="py-3 px-4 font-semibold">{s.name}</td>
                    <td className="py-3 px-4">{s.email}</td>
                    <td className="py-3 px-4">{s.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
