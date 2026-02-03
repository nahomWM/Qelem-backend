import React, { useState , useEffect} from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext.jsx";

const Course_section = () => { // default empty array
  const { theme } = useTheme();
  const [courseType, setCourseType] = useState("all");

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("https://qelem-backend.onrender.com/api/courses");
        const data = await res.json();

        if (!res.ok && res.status !== 200) {
          throw new Error(data.message || "Failed to fetch courses");
        }

        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <div className="p-6">Loading courses...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;

  const filteredCourses =
    courseType === "all"
      ? courses
      : courses.filter((c) => c.category?.toLowerCase() === courseType);

  // Fade animation
  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Handle empty courses
  if (!courses || courses.length === 0) {
    return (
      <section className="lg:px-20 pt-10 pb-20">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-500 dark:text-gray-400">
            No courses available at the moment.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="featured-programs"
      className="lg:px-20 pt-10 pb-20"
      style={{ backgroundColor: theme.colors.hero2 }}
    >
      <div className="container mx-auto px-4">
        {/* Filters */}
        <div className="flex mb-10">
          <ul className="flex gap-6 font-semibold">
            {["all", "website"].map((type) => (
              <li
                key={type}
                onClick={() => setCourseType(type)}
                className="cursor-pointer px-5 py-2 rounded-full transition"
                style={{
                  background:
                    courseType === type
                      ? theme.colors.primary
                      : theme.colors.background,
                  color:
                    courseType === type
                      ? theme.colors.contrast
                      : theme.colors.hero3,
                  boxShadow:
                    courseType === type
                      ? "0 10px 25px rgba(0,0,0,0.15)"
                      : "none",
                }}
              >
                {type === "all" ? "All Programs" : "Web Development"}
              </li>
            ))}
          </ul>
        </div>

        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-col-4 gap-5"
          variants={fadeVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl overflow-hidden transition hover:-translate-y-1"
              style={{
                backgroundColor: theme.colors.background,
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              }}
            >
              <div className="relative">
                <img
                  src={course.image || "/images/default-course.jpg"}
                  alt={course.title}
                  className="w-full p-3 rounded-3xl h-70 object-cover"
                />
              </div>

              <div className="p-6">
                <div
                  className="text-sm mb-2 flex gap-3"
                  style={{ color: theme.colors.nav_text }}
                >
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span>{course.category}</span>
                </div>

                <h3
                  className="text-xl font-bold mb-3 leading-snug"
                  style={{ color: theme.colors.surface }}
                >
                  {course.title}
                </h3>

                <p
                  className="text-sm mb-6 leading-relaxed"
                  style={{ color: theme.colors.nav_text }}
                >
                  {course.shortDescription}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <Link
                    to={`/coursedetail/${course.id}`}
                    className="font-semibold text-sm flex items-center gap-1"
                    style={{ color: theme.colors.nav_text }}
                  >
                    Learn More <span className="text-lg">→</span>
                  </Link>

                  <Link
                    to={`/register/${course.id}`}
                    className="px-4 py-2 rounded-lg text-sm font-semibold transition"
                    style={{
                      border: `1px solid ${theme.colors.primary}`,
                      color: theme.colors.primary,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = theme.colors.primary;
                      e.currentTarget.style.color = theme.colors.contrast;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = theme.colors.primary;
                    }}
                  >
                    Apply Now →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Course_section;
