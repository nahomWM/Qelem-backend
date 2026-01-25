import React, { useState, useEffect } from "react";
import API from "../../utils/api";

const ManageUsers = () => {
  const [type, setType] = useState("student");
  const [userList, setUserList] = useState([]);
  const [search, setSearch] = useState("");
  const [expandedRows, setExpandedRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/admin/users/role/${type}`);
        setUserList(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [type]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await API.delete(`/admin/users/${id}`);
        setUserList(userList.filter((u) => u._id !== id));
      } catch (error) {
        alert("Error deleting user");
      }
    }
  };

  const toggleRow = (id) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const filtered = userList.filter(
    (user) =>
      user.role === type &&
      (`${user.firstName} ${user.lastName}`).toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="p-6 text-center">Loading Users...</div>;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-semibold">Manage Users</h2>

        {/* User Type Switch */}
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setType("student")}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${type === "student" ? "bg-[#0b4e4e] text-white" : "text-gray-600"
              }`}
          >
            Students
          </button>

          <button
            onClick={() => setType("instructor")}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${type === "instructor"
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
              <th className="py-3 px-4 font-semibold">Joined</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((user, i) => {
              return (
                <React.Fragment key={user._id}>
                  <tr
                    className="border-t hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => toggleRow(user._id)}
                  >
                    <td className="py-3 px-4">{i + 1}</td>
                    <td className="py-3 px-4 font-semibold">{user.firstName} {user.lastName}</td>
                    <td className="py-3 px-4 text-gray-600">{user.email}</td>
                    <td className="py-3 px-4 text-gray-600">{user.phoneNumber}</td>
                    <td className="py-3 px-4">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-right">
                      <button className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-lg hover:bg-yellow-600 mr-2">
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(user._id);
                        }}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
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
