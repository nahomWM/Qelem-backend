import React, { useState , useEffect} from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext.jsx";
import SkeletonCard from "../skeleton/SkeletonCard.jsx";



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

  // if (loading) return <div className="p-6">Loading courses...</div>;
  if (loading) {
    return (
      <section className="lg:px-20 pt-7 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }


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
      className="lg:px-20 pt-7 pb-20"
      // style={{ backgroundColor: theme.colors.hero2 }}
    >
      <div className="container mx-auto px-4">
        {/* Filters */}
       <div className="mb-10">
          <ul className="flex items-center gap-3 font-semibold">
            {["all", "website"].map((type) => {
              const isActive = courseType === type;

              return (
                <li
                  key={type}
                  onClick={() => setCourseType(type)}
                  className="cursor-pointer px-6 py-2.5 rounded-sm transition-all duration-300"
                  style={{
                    background: isActive
                      ? theme.colors.primary
                      : "transparent",
                    color: isActive
                      ? theme.colors.contrast
                      : theme.colors.hero3,
                    boxShadow: isActive
                      ? "0 8px 20px rgba(0,0,0,0.18)"
                      : "inset 0 0 0 1px rgba(0,0,0,0.08)",
                    transform: isActive ? "translateY(-1px)" : "translateY(0)",
                  }}
                >
                  {type === "all" ? "All Programs" : "Web Development"}
                </li>
              );
            })}
          </ul>

          {/* underline accent */}
          <div
            className="mt-4 h-[2px] w-full rounded-full"
            style={{ background: theme.colors.primary + "20" }}
          />
        </div>


        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-col-4 gap-5"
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
                  src={course.image || "https://tse3.mm.bing.net/th/id/OIP.cxv0dpRlbNkQL_to0ClCnQHaDe?pid=Api&P=0&h=220"}
                  alt={course.title}
                  className="w-full p-3 rounded-3xl h-45 object-cover"
                />
              </div>

              <div className="p-4">
                <div
                  className="text-sm mb-2 flex gap-3"
                  style={{ color: theme.colors.nav_text }}
                >
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span>{course.category}</span>
                </div>

                <h3
                  className="text-lg font-bold mb-3 leading-snug"
                  style={{ color: theme.colors.surface }}
                >
                  {course.title}
                </h3>

                <p
                  className="text-sm mb-6 leading-relaxed"
                  style={{ color: theme.colors.nav_text }}
                >
                  {course.shortDescription || "You can still enroll, but we recommend reviewing the suggested topics beforehand to ensure you can keep up with the course content."}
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
