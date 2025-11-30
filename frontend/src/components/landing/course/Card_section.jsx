import React, { useState } from "react";
import { motion } from "framer-motion";
import { course } from "../../../assets/data/course.js";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext.jsx";

const Course_section = () => {
  const { theme } = useTheme();
  const [courseType, setcourseType] = useState("all");

  const filteredCourses =
    courseType === "all"
      ? course
      : course.filter((c) => c.type === courseType);

  //  ONLY ONE SIMPLE FADE ANIMATION
  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="featured-programs"
      className="lg:px-20 py-20"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="container mx-auto px-4">
        

        {/*  Filters */}
        <div className="flex justify-center mb-10">
          <ul className="flex gap-6 font-semibold">
            {["all", "website"].map((type) => (
              <li
                key={type}
                onClick={() => setcourseType(type)}
                className="cursor-pointer px-5 py-2 rounded-full transition"
                style={{
                  background:
                    courseType === type
                      ? theme.colors.primary
                      : theme.colors.surface,
                  color:
                    courseType === type
                      ? theme.colors.contrast
                      : theme.colors.text,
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

        {/*  ONE FADE FOR ALL COURSES */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={fadeVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: theme.colors.surface,
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              }}
            >
              {/*  Image */}
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-52 object-cover"
                />
                <span
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: theme.colors.primary,
                    color: theme.colors.contrast,
                  }}
                >
                  {course.duration}
                </span>
              </div>

              {/*  Content */}
              <div className="p-6">
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: theme.colors.heading }}
                >
                  {course.title}
                </h3>

                <div
                  className="flex justify-between text-sm mb-3"
                  style={{ color: theme.colors.text }}
                >
                  <span>{course.duration}</span>
                  <span>{course.certification}</span>
                  <span>Fall & Spring</span>
                </div>

                <p className="text-sm mb-6">{course.description}</p>

                <div className="flex gap-3">
                  <Link
                    to={`/coursedetail/${course.id}`}
                    className="flex-1 text-center py-2 rounded-lg font-semibold transition"
                    style={{ color: theme.colors.heading }}
                  >
                    Learn More →
                  </Link>

                  {/*  Apply Button (No motion, only CSS hover) */}
                  <div
                    className="flex-1 rounded-lg transition"
                    style={{
                      border: `1px solid ${theme.colors.primary}`,
                      color: theme.colors.primary,
                    }}
                  >
                    <Link
                      to={`/register`}
                      className="block text-center py-2 rounded-lg font-semibold w-full h-full hover:bg-opacity-90"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          theme.colors.primary;
                        e.currentTarget.style.color =
                          theme.colors.contrast;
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
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Course_section;
