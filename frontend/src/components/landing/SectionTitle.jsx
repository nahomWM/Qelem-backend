import React from 'react'
import { useTheme } from '../../context/ThemeContext';

const SectionTitle = ({tag, title, description}) => {
  
  const { theme } = useTheme();
  return (
    <div
    //  style={{ backgroundColor: theme.colors.hero2 }}
    >
      <div className="pt-15 px-6 lg:px-24 text-start ">

          <h2
            className="text-xl md:text-xl  mb-4 tracking-wide"
            style={{ color: theme.colors.primary }}
          >
            {tag}
          </h2> 
          <h2
            className="text-3xl md:text-4xl font-semibold  tracking-wide"
            style={{ color: theme.colors.surface }}
          >
            {title}
          </h2>

          <p
            className="text-md"
            style={{ color: theme.colors.nav_text }}
          >
           {description}
          </p>
        </div>
    </div>
  )
}

export default SectionTitle
