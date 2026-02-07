import React, { useEffect, useState } from "react";
import axios from "axios";
import AddInstructorModal from "../../components/dashboard/common/AddInstructorModal";
import { useUser } from "../../context/UserContext";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const ManageInstructors = () => {
  const { token } = useUser();
  const [instructors, setInstructors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [openAdd, setOpenAdd] = useState(false);

  // 🔹 Fetch instructors
useEffect(() => {
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "https://qelem-backend.onrender.com/api/admin/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch users");
      }

      // FILTER instructor
      const instructorsOnly = data.filter(
        (user) => user.role === "instructor"
      );

      setInstructors(instructorsOnly);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, [token]);


  // 🔹 Approve instructor
  const approveInstructor = async (id) => {
    try {
      await axios.put(`/api/users/${id}/approve`);
      setInstructors((prev) =>
        prev.map((i) =>
          i._id === id ? { ...i, status: "active" } : i
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  // 🔹 Delete instructor
  const deleteInstructor = async (id) => {
    if (!window.confirm("Delete this instructor?")) return;

    try {
      await axios.delete(`/api/users/${id}`);
      setInstructors((prev) => prev.filter((i) => i._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const filtered = instructors.filter((i) =>
    `${i.firstName} ${i.lastName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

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
      <button
        onClick={() => setOpenAdd(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        + Add Instructor
      </button>

      <AddInstructorModal
        isOpen={openAdd}
        onClose={() => setOpenAdd(false)}
        onCreated={() => {
          // re-fetch instructors
          window.location.reload();
        }}
      />
      
      {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((i, idx) => (
              <tr key={i._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3 font-semibold">
                  {i.firstName} {i.lastName}
                </td>
                <td className="p-3">{i.email}</td>
                <td className="p-3">{i.phoneNumber}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      i.status === "active"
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
                      onClick={() => approveInstructor(i._id)}
                      className="px-3 py-1 bg-green-600 text-white rounded"
                    >
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => deleteInstructor(i._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No instructors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>)}
    </div>
  );
};

export default ManageInstructors;
