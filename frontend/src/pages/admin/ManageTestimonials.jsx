import React, { useEffect, useState } from "react";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const ManageTestimonials = () => {
  const [testimonies, setTestimonies] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null); // Track which testimonial is being edited
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    message: "",
    image: "",
    highlight: false,
  });

  // Fetch testimonials
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://qelem-backend.onrender.com/api/testimonials"
        );
        const data = await res.json();
        if (!res.ok) throw new Error("Failed to fetch testimonials");
        setTestimonies(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  // Delete testimonial
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this testimonial?")) return;

    try {
      const res = await fetch(
        `https://qelem-backend.onrender.com/api/testimonials/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to delete testimonial");

      setTestimonies((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // Add or Update testimonial
  const handleSave = async () => {
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId
        ? `https://qelem-backend.onrender.com/api/testimonials/${editingId}`
        : "https://qelem-backend.onrender.com/api/testimonials";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save testimonial");

      if (editingId) {
        setTestimonies((prev) =>
          prev.map((t) => (t._id === editingId ? data : t))
        );
      } else {
        setTestimonies((prev) => [data, ...prev]);
      }

      setFormData({
        name: "",
        role: "",
        message: "",
        image: "",
        highlight: false,
      });
      setIsAdding(false);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // Start editing
  const handleEdit = (testimonial) => {
    setFormData({
      name: testimonial.name,
      role: testimonial.role,
      message: testimonial.message,
      image: testimonial.image,
      highlight: testimonial.highlight,
    });
    setEditingId(testimonial._id);
    setIsAdding(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Testimonials</h1>

        <button
          onClick={() => {
            setIsAdding(true);
            setEditingId(null);
            setFormData({
              name: "",
              role: "",
              message: "",
              image: "",
              highlight: false,
            });
          }}
          className="flex items-center gap-2 bg-[#0B4E4E] text-white px-5 py-2 rounded-xl hover:bg-[#093f3f]"
        >
          <PlusCircle className="w-5 h-5" />
          Add Testimonial
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? "Edit Testimonial" : "Add New Testimonial"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Full Name"
              className="border p-3 rounded-lg"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Position (ex: Developer)"
              className="border p-3 rounded-lg"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            />
            <select
              className="border p-3 rounded-lg"
              value={formData.highlight ? "highlight" : "normal"}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  highlight: e.target.value === "highlight",
                })
              }
            >
              <option value="normal">Normal</option>
              <option value="highlight">Highlight</option>
            </select>
            <input
              type="text"
              placeholder="Image URL"
              className="border p-3 rounded-lg"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
            <textarea
              placeholder="Comment"
              className="border p-3 rounded-lg col-span-2"
              rows="3"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              {editingId ? "Update" : "Add"}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
              }}
              className="bg-gray-300 px-5 py-2 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Testimonials List */}
      {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {testimonies.map((t) => (
          <div
            key={t._id}
            className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
          >
            <div className="flex justify-center">
              <img
                src={t.image || "https://via.placeholder.com/150"}
                alt={t.name}
                className="w-24 h-24 object-cover rounded-full border"
              />
            </div>

            <h2 className="text-xl font-bold text-center mt-4">{t.name}</h2>
            <p className="text-center text-gray-500">{t.role}</p>
            <p className="text-gray-700 text-sm mt-3 text-center">{t.message}</p>

            <div className="text-center mt-3">
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  t.highlight
                    ? "bg-yellow-200 text-yellow-800"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {t.highlight ? "highlight" : "normal"}
              </span>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() => handleEdit(t)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
              >
                <Pencil className="w-4 h-4" /> Edit
              </button>
              <button
                onClick={() => handleDelete(t._id)}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>)}
    </div>
  );
};

export default ManageTestimonials;
