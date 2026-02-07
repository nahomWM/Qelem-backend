import React, { useEffect, useState } from "react";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "https://qelem-backend.onrender.com/api/admin/courses",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch courses");
        }

        setCourses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [token]);


const handleDelete = async (id) => {
  if (!window.confirm("Delete this course?")) return;

  try {
    const res = await fetch(
      `https://qelem-backend.onrender.com/api/admin/courses/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to delete course");
    }

    setCourses((prev) => prev.filter((c) => c._id !== id));
  } catch (error) {
    console.error(error);
  }
};

  


  return (
    <div className="p-6">
    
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



      {/* Course Cards */}
      {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow rounded-xl p-4 border hover:shadow-lg transition"
          >
            {/* Image */}
            <img
              src={item.image || "https://via.placeholder.com/300"}
              alt={item.title}
              className="h-40 w-full object-cover rounded-lg"
            />

            {/* Content */}
            <div className="mt-4">
              <h2 className="text-xl font-bold">{item.title}</h2>

              <p className="text-sm text-gray-500">
                {item.courseType} • {item.level}
              </p>

              <p className="text-sm text-gray-700 mt-2">
                {item.description}
              </p>

              <div className="flex justify-between mt-4 text-sm">
                <span className="font-semibold">
                  {item.durationMonths} months
                </span>

                <span className="text-green-700 font-medium">
                  {item.certification}
                </span>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Instructor: {item.instructor?.firstName}{" "}
                {item.instructor?.lastName}
              </p>

              <p className="text-xs mt-1">
                Status:{" "}
                <span
                  className={`font-semibold ${
                    item.status === "approved"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {item.status}
                </span>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-5">
              <Link
                to={`/dashboard/admin/edit-course/${item._id}`}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
              >
                <Pencil className="w-4 h-4" /> Edit
              </Link>

              <button
                onClick={() => handleDelete(item._id)}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
     )}
    </div>
  );
};

export default ManageCourses;
