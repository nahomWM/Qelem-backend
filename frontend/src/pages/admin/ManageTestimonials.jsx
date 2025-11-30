import React, { useState } from "react";
import testimoniesData from "../../assets/data/testimonies"; // update path
import { Pencil, Trash2, PlusCircle } from "lucide-react";

const ManageTestimonials = () => {
  const [testimonies, setTestimonies] = useState(testimoniesData);
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    position: "",
    comment: "",
    image: "",
    style: "normal",
  });

  // Delete testimonial
  const handleDelete = (id) => {
    setTestimonies(testimonies.filter((t) => t.id !== id));
  };

  // Add testimonial
  const handleAdd = () => {
    const newTestimony = {
      id: Date.now(),
      ...formData,
      image: formData.image || "https://via.placeholder.com/150",
    };

    setTestimonies([...testimonies, newTestimony]);

    setFormData({
      name: "",
      position: "",
      comment: "",
      image: "",
      style: "normal",
    });

    setIsAdding(false);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Testimonials</h1>

        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-[#0B4E4E] text-white px-5 py-2 rounded-xl hover:bg-[#093f3f]"
        >
          <PlusCircle className="w-5 h-5" />
          Add Testimonial
        </button>
      </div>

      {/* Add Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border">
          <h2 className="text-xl font-bold mb-4">Add New Testimonial</h2>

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
              value={formData.position}
              onChange={(e) =>
                setFormData({ ...formData, position: e.target.value })
              }
            />

            <select
              className="border p-3 rounded-lg"
              value={formData.style}
              onChange={(e) =>
                setFormData({ ...formData, style: e.target.value })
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
              value={formData.comment}
              onChange={(e) =>
                setFormData({ ...formData, comment: e.target.value })
              }
            ></textarea>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleAdd}
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              Add
            </button>
            <button
              onClick={() => setIsAdding(false)}
              className="bg-gray-300 px-5 py-2 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {testimonies.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
          >
            {/* Image */}
            <div className="flex justify-center">
              <img
                src={t.image}
                alt={t.name}
                className="w-24 h-24 object-cover rounded-full border"
              />
            </div>

            {/* Content */}
            <h2 className="text-xl font-bold text-center mt-4">{t.name}</h2>
            <p className="text-center text-gray-500">{t.position}</p>

            <p className="text-gray-700 text-sm mt-3 text-center">{t.comment}</p>

            <div className="text-center mt-3">
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  t.style === "highlight"
                    ? "bg-yellow-200 text-yellow-800"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {t.style}
              </span>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-6">
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                <Pencil className="w-4 h-4" /> Edit
              </button>

              <button
                onClick={() => handleDelete(t.id)}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageTestimonials;
