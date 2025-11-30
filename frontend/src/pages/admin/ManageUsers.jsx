import React, { useState } from "react";
import { users as initialUsers } from "../../assets/data/Users";

const ManageUsers = () => {
  const [type, setType] = useState("student");
  const [userList, setUserList] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [expandedRows, setExpandedRows] = useState([]); // Track expanded rows

  const handleDelete = (id) => {
    setUserList(userList.filter((u) => u.id !== id));
  };

  const toggleRow = (id) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleApprove = (studentId, courseIndex) => {
    const updated = userList.map((u) => {
      if (u.id === studentId) {
        const updatedCourses = [...u.courses];
        updatedCourses[courseIndex].initialPaymentStatus = "approved";
        return { ...u, courses: updatedCourses };
      }
      return u;
    });
    setUserList(updated);
  };

  const handleReject = (studentId, courseIndex) => {
    const updated = userList.map((u) => {
      if (u.id === studentId) {
        const updatedCourses = [...u.courses];
        updatedCourses[courseIndex].initialPaymentStatus = "rejected";
        return { ...u, courses: updatedCourses };
      }
      return u;
    });
    setUserList(updated);
  };

  const filtered = userList.filter(
    (user) =>
      user.role === type &&
      user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-semibold">Manage Users</h2>

        {/* User Type Switch */}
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
              type === "instructor"
                ? "bg-[#0b4e4e] text-white"
                : "text-gray-600"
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

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 font-semibold">#</th>
              <th className="py-3 px-4 font-semibold">Name</th>
              <th className="py-3 px-4 font-semibold">Email</th>
              <th className="py-3 px-4 font-semibold">Phone</th>
              {type === "student" ? (
                <th className="py-3 px-4 font-semibold">Enrolled</th>
              ) : (
                <th className="py-3 px-4 font-semibold">Courses</th>
              )}
              <th className="py-3 px-4 font-semibold">Joined</th>
              {type === "student" && (
                <th className="py-3 px-4 font-semibold">Approval</th>
              )}
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((user, i) => {
              const isExpanded = expandedRows.includes(user.id);
              return (
                <React.Fragment key={user.id}>
                  <tr
                    className="border-t hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => toggleRow(user.id)}
                  >
                    <td className="py-3 px-4">{i + 1}</td>
                    <td className="py-3 px-4 font-semibold">{user.name}</td>
                    <td className="py-3 px-4 text-gray-600">{user.email}</td>
                    <td className="py-3 px-4 text-gray-600">{user.phone}</td>
                    {type === "student" ? (
                      <td className="py-3 px-4">{user.enrolledCourses} courses</td>
                    ) : (
                      <td className="py-3 px-4">{user.totalCourses} courses</td>
                    )}
                    <td className="py-3 px-4">{user.joined}</td>
                    {type === "student" && (
                      <td className="py-3 px-4">
                        <button className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                          {isExpanded ? "Hide" : "View"}
                        </button>
                      </td>
                    )}
                    <td className="py-3 px-4 text-right">
                      <button className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-lg hover:bg-yellow-600 mr-2">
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

                  {/* Collapsible approval section */}
                  {isExpanded && type === "student" && (
                    <tr>
                      <td colSpan="8" className="bg-gray-50 p-4">
                        {user.courses.map((c, index) => (
                          <div
                            key={index}
                            className="flex flex-col md:flex-row md:items-center gap-4 mb-2 border-b pb-2"
                          >
                            <span className="font-medium w-1/3">{c.course_name}</span>

                            {/* View Receipt */}
                            {c.receipt && (
                              <button
                                onClick={() => window.open(c.receipt, "_blank")}
                                className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-xs"
                              >
                                View Receipt
                              </button>
                            )}

                            {c.initialPaymentStatus === "pending" && (
                              <>
                                <button
                                  onClick={() => handleApprove(user.id, index)}
                                  className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-xs"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleReject(user.id, index)}
                                  className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs"
                                >
                                  Reject
                                </button>
                              </>
                            )}

                            {c.initialPaymentStatus === "approved" && (
                              <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                                Approved
                              </span>
                            )}
                            {c.initialPaymentStatus === "rejected" && (
                              <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">
                                Rejected
                              </span>
                            )}
                          </div>
                        ))}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-center py-6 text-gray-500">
            No {type} users found.
          </p>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
