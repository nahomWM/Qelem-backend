import React from 'react'
import { useTheme } from '../../context/ThemeContext';

const SectionTitle = () => {
     const { theme } = useTheme();
  return (
    <div
     style={{ backgroundColor: theme.colors.background }}
    >
      <div className="px-5 text-center ">
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide"
            style={{ color: theme.colors.heading }}
          >
            Our Courses
          </h2>

          <p
            className="max-w-2xl mx-auto text-lg"
            style={{ color: theme.colors.text }}
          >
            Explore industry-ready programs designed to build real-world skills
            and shape your future with confidence.
          </p>
        </div>
    </div>
  )
}

export default SectionTitle
