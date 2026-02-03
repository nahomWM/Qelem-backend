import React, { useState } from "react";

const initialInstructors = [
  {
    id: 3,
    role: "instructor",
    name: "John Doe",
    email: "john@example.com",
    phone: "0911223344",
    skills: ["React", "Node.js"],
    education: "BSc Computer Science",
    joined: "2025-10-15",
    status: "pending",
    proposedCourses: [
      { id: 101, name: "React for Beginners", assignedStudents: [] },
    ],
  },
];

const ManageInstructors = () => {
  const [instructors, setInstructors] = useState(initialInstructors);
  const [search, setSearch] = useState("");

  const filtered = instructors.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const approveInstructor = (id) => {
    setInstructors((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: "approved" } : i
      )
    );
  };

  const deleteInstructor = (id) => {
    setInstructors((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Manage Instructors</h2>
        <input
          type="text"
          placeholder="Search instructor..."
          className="px-4 py-2 border rounded-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Courses</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((i, idx) => (
              <tr key={i.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3 font-semibold">{i.name}</td>
                <td className="p-3">{i.email}</td>
                <td className="p-3">{i.phone}</td>
                <td className="p-3">
                  {i.proposedCourses.map((c) => (
                    <div key={c.id}>{c.name}</div>
                  ))}
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      i.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {i.status}
                  </span>
                </td>
                <td className="p-3 text-right flex gap-2 justify-end">
                  {i.status === "pending" && (
                    <button
                      onClick={() => approveInstructor(i.id)}
                      className="px-3 py-1 bg-green-600 text-white rounded"
                    >
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => deleteInstructor(i.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No instructors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageInstructors;
