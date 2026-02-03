import React, { useState } from "react";
import { course as courseData } from "../../assets/data/course.js"; // update to correct path
import { Pencil, Trash2, PlusCircle} from "lucide-react";
import { Link } from "react-router-dom";

const ManageCourses = () => {
  const [courses, setCourses] = useState(courseData);

  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    duration: "",
    description: "",
    certification: "",
    image: "",
  });

  const handleDelete = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const handleAddCourse = () => {
    const newCourse = {
      id: Date.now(),
      ...formData,
      image: formData.image || "https://via.placeholder.com/150",
    };

    setCourses([...courses, newCourse]);
    setFormData({
      title: "",
      duration: "",
      description: "",
      type: "",
      certification: "",
      image: "",
    });
    setIsAdding(false);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Courses</h1>

       <Link to="/dashboard/admin/addcourse">
        
        <button
          
          className="flex items-center gap-2 bg-[#0B4E4E] text-white px-5 py-2 rounded-xl hover:bg-[#093f3f]"
        >
          <PlusCircle className="w-5 h-5" />
          Add Course
        </button>
        </Link> 
      </div>

      {/* Add Course Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border">
          <h2 className="text-xl font-bold mb-4">Add New Course</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Course Title"
              className="border p-3 rounded-lg"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Course Type"
              className="border p-3 rounded-lg"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Duration (e.g. 3 months | Free)"
              className="border p-3 rounded-lg"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Certification"
              className="border p-3 rounded-lg"
              value={formData.certification}
              onChange={(e) =>
                setFormData({ ...formData, certification: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Image URL"
              className="border p-3 rounded-lg col-span-2"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
            <textarea
              placeholder="Description"
              className="border p-3 rounded-lg col-span-2"
              rows="3"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleAddCourse}
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              Add Course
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

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow rounded-xl p-4 border hover:shadow-lg transition"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="h-40 w-full object-cover rounded-lg"
            />

            {/* Content */}
            <div className="mt-4">
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="text-sm text-gray-500">{item.type}</p>
              <p className="text-sm text-gray-700 mt-2">{item.description}</p>

              <div className="flex justify-between mt-4 text-sm">
                <span className="font-semibold">{item.duration}</span>
                <span className="text-green-700 font-medium">
                  {item.certification}
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-5">
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                <Pencil className="w-4 h-4" /> Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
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

export default ManageCourses;
