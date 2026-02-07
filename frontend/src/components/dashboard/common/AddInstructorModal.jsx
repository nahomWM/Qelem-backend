import React, { useState } from "react";
import axios from "axios";

const AddInstructorModal = ({ isOpen, onClose, onCreated }) => {
  const [form, setForm] = useState({
    username: "",
    fullName: "",
    email: "",
    phoneNumber: "",
    educationLevel: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("https://qelem-backend.onrender.com/api/auth/register", {
        ...form,
        password: "Temp@123", // temporary password
        role: "instructor",
      });

      onCreated(); // refresh instructors
      onClose();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to add instructor");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Add Instructor</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="fullName"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={handleChange}
            required
          />

          <input
            name="username"
            placeholder="Username"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={handleChange}
            required
          />

          <input
            name="phoneNumber"
            placeholder="Phone Number"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={handleChange}
          />

          <input
            name="educationLevel"
            placeholder="Education Level"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={handleChange}
          />

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              {loading ? "Creating..." : "Create Instructor"}
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-500 mt-3">
          Default password: <strong>Temp@123</strong>
        </p>
      </div>
    </div>
  );
};

export default AddInstructorModal;
