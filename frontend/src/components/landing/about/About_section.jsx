import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import { Eye, Star, Rocket } from 'lucide-react';



const About_section = () => {
  const { theme } = useTheme();

  const cardStyle = {
    backgroundColor: theme.colors.background,
    color: theme.colors.nav_text,
    borderRadius: "16px",
   
    padding: "2rem",
    height: "100%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  };

  const iconStyle = {
    fontSize: "2rem",
    color: theme.colors.primary,
    marginBottom: "1rem",
  };

  const titleStyle = {
    color: theme.colors.surface,
    fontWeight: "700",
    fontSize: "1.25rem",
    marginBottom: "0.75rem",
  };

  //  Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="py-20 lg:px-20"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="container mx-auto px-4">

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/*  Mission */}
          <motion.div variants={cardVariants} whileHover={{ y: -8 }}>
            <div style={cardStyle} className="border border-gray-300">
                
              <div style={iconStyle}><Rocket  size={40} /></div>
              <h3 style={titleStyle}>Our Mission</h3>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.
              </p>
            </div>
          </motion.div>

          {/*  Vision */}
          <motion.div variants={cardVariants} whileHover={{ y: -8 }}>
            <div style={cardStyle} className="border border-gray-300">
             <div style={iconStyle}><Eye  size={45} /></div>
              <h3 style={titleStyle}>Our Vision</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua ut
                enim ad minim.
              </p>
            </div>
          </motion.div>

          {/*  Values */}
          <motion.div variants={cardVariants} whileHover={{ y: -8 }}>
            <div style={cardStyle} className="border border-gray-300">
             <div style={iconStyle}><Star  size={40} /></div>
              <h3 style={titleStyle}>Our Values</h3>
              <p>
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
                officia deserunt mollit anim id est laborum consectetur
                adipiscing elit.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default About_section;
