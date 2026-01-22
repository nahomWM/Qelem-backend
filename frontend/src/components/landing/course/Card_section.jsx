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
      className="lg:px-20 pt-10 pb-20 "
      style={{ backgroundColor: theme.colors.hero2 }}
    >
      <div className="container  mx-auto px-4">
        

        {/*  Filters */}
        <div className="flex  mb-10">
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

        {/* <hr className="my-10" style={{border: 'none', height: '1px', background: 'black'}} /> */}


        {/*  ONE FADE FOR ALL COURSES */}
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
  {/* Image */}
  <div className="relative">
    <img
      src={course.image}
      alt={course.title}
      className="w-full p-3 rounded-3xl h-70 object-cover"
    />

    {/* Duration badge
    <span
      className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold"
      style={{
        backgroundColor: theme.colors.primary,
        color: theme.colors.contrast,
      }}
    >
      {course.duration}
    </span> */}
  </div>

  {/* Content */}
  <div className="p-6">
    {/* Meta info */}
    <div
      className="text-sm mb-2 flex gap-3"
      style={{ color: theme.colors.nav_text }}
    >
      <span>{course.duration}</span>
      <span>•</span>
      <span>{course.type}</span>
    </div>

    {/* Title */}
    <h3
      className="text-xl font-bold mb-3 leading-snug"
      style={{ color: theme.colors.surface }}
    >
      {course.title}
    </h3>

    {/* Description */}
    <p
      className="text-sm mb-6 leading-relaxed"
      style={{ color: theme.colors.nav_text }}
    >
      {course.description}
    </p>

    {/* Actions */}
    <div className="flex items-center justify-between gap-4">
      {/* Learn More */}
      <Link
        to={`/coursedetail/${course.id}`}
        className="font-semibold text-sm flex items-center gap-1"
        style={{ color: theme.colors.nav_text }}
      >
        Learn More
        <span className="text-lg">→</span>
      </Link>

      {/* Apply Now */}
      <Link
        to="/register"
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
