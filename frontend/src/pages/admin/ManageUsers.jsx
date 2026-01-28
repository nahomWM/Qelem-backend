import React, { useState } from "react";

// Mock data
const initialUsers = [
  {
    id: 1,
    role: "student",
    name: "Abel M.",
    email: "abel@example.com",
    phone: "0912345678",
    joined: "2025-11-01",
    courses: [], 
    status: "approved", 
  },
  {
    id: 2,
    role: "student",
    name: "Samrawit K.",
    email: "sam@example.com",
    phone: "0911122334",
    joined: "2025-10-29",
    courses: [],
    status: "approved",
  },
  {
    id: 3,
    role: "instructor",
    name: "John Doe",
    email: "john@example.com",
    phone: "0911223344",
    skills: ["React", "Node.js"],
    education: "BSc Computer Science",
    joined: "2025-10-15",
    status: "approved", 
    proposedCourses: [
      { id: 101, name: "React for Beginners", assignedStudents: [] },
    ],
  },
];

const ManageUsers = () => {
  const [type, setType] = useState("student");
  const [userList, setUserList] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [expandedRows, setExpandedRows] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const toggleRow = (id) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  // Delete user
  const handleDelete = (id) => {
    setUserList(userList.filter((u) => u.id !== id));
  };

  // Approve instructor
  const handleInstructorApprove = (id) => {
    setUserList((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "approved" } : u))
    );
  };

  // Open assign students modal
  const openAssignModal = (instructor, course) => {
    setSelectedInstructor(instructor);
    setSelectedCourse(course);
    // preselect already assigned students
    setSelectedStudents(course.assignedStudents || []);
    setShowAssignModal(true);
  };

  // Toggle student selection
  const toggleStudentSelection = (studentId) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  // Save assigned students
  const handleAssignStudents = () => {
    setUserList((prev) =>
      prev.map((u) => {
        if (u.id === selectedInstructor.id) {
          const updatedCourses = u.proposedCourses.map((c) =>
            c.id === selectedCourse.id
              ? { ...c, assignedStudents: selectedStudents }
              : c
          );
          return { ...u, proposedCourses: updatedCourses };
        }
        return u;
      })
    );
    setShowAssignModal(false);
    setSelectedInstructor(null);
    setSelectedCourse(null);
    setSelectedStudents([]);
  };

  // Filtered list
  const filtered = userList.filter(
    (u) =>
      u.role === type &&
      u.name.toLowerCase().includes(search.toLowerCase())
  );

  // List of approved students for assignment
  const approvedStudents = userList.filter(
    (u) => u.role === "student" && u.status === "approved"
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-semibold">Manage Users</h2>

        {/* Type toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setType("student")}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${
              type === "student" ? "bg-[#0b4e4e] text-white" : "text-gray-600"
            }`}
          >
            Students
          </button>
          <button
            onClick={() => setType("instructor")}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${
              type === "instructor" ? "bg-[#0b4e4e] text-white" : "text-gray-600"
            }`}
          >
            Instructors
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search user..."
          className="px-4 py-2 border rounded-lg shadow-sm bg-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* User Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 font-semibold">#</th>
              <th className="py-3 px-4 font-semibold">Name</th>
              <th className="py-3 px-4 font-semibold">Email</th>
              <th className="py-3 px-4 font-semibold">Phone</th>
              {type === "instructor" && (
                <>
                  <th className="py-3 px-4 font-semibold">Courses</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </>
              )}
              <th className="py-3 px-4 font-semibold">Joined</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => (
              <React.Fragment key={user.id}>
                <tr
                  className="border-t hover:bg-gray-50 transition cursor-pointer"
                  onClick={() => toggleRow(user.id)}
                >
                  <td className="py-3 px-4">{i + 1}</td>
                  <td className="py-3 px-4 font-semibold">{user.name}</td>
                  <td className="py-3 px-4 text-gray-600">{user.email}</td>
                  <td className="py-3 px-4 text-gray-600">{user.phone}</td>
                  {type === "instructor" && (
                    <>
                      <td className="py-3 px-4">
                        {user.proposedCourses.map((c) => (
                          <div key={c.id} className="flex items-center justify-between mb-1">
                            <span>{c.name}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openAssignModal(user, c);
                              }}
                              className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                            >
                              Assign Students
                            </button>
                          </div>
                        ))}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          user.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : user.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                    </>
                  )}
                  <td className="py-3 px-4">{user.joined}</td>
                  <td className="py-3 px-4 text-right flex justify-end gap-2">
                    {type === "instructor" && user.status === "pending" && (
                      <button
                        onClick={() => handleInstructorApprove(user.id)}
                        className="px-2 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700"
                      >
                        Approve
                      </button>
                    )}
                    <button className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-lg hover:bg-yellow-600">
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Assign Students Modal */}
      {showAssignModal && selectedInstructor && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">
              Assign Students to "{selectedCourse.name}"
            </h3>
            <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
              {approvedStudents.map((s) => (
                <label key={s.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(s.id)}
                    onChange={() => toggleStudentSelection(s.id)}
                  />
                  {s.name} ({s.email})
                </label>
              ))}
              {approvedStudents.length === 0 && (
                <p className="text-gray-500">No approved students available.</p>
              )}
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowAssignModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignStudents}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
