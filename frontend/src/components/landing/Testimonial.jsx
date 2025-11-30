import React from "react";
import { motion } from "framer-motion";
import testimonies from "../../assets/data/testimonies.js";
import { useTheme } from "../../context/ThemeContext.jsx";

const Testimonial = () => {
  const { theme } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
      id="testimonials"
      className="lg:px-20 py-20"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-15">
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide"
            style={{ color: theme.colors.heading }}
          >
            Testimonials
          </h2>

          <p
            className="max-w-2xl mx-auto text-lg"
            style={{ color: theme.colors.text }}
          >
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        {/*  Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonies.map((testimonie) => {
            const isMiddle = testimonie.id === 2; //  second card

            return (
              <motion.div
                key={testimonie.id}
                variants={cardVariants}
                whileHover={{ y: -10 }}
                className={`rounded-2xl overflow-hidden ${
                  isMiddle ? "lg:scale-110 z-10" : ""
                }`}
                style={{
                  backgroundColor: isMiddle
                    ? theme.colors.secondary_primary       //  different middle color
                    : theme.colors.surface,
                  boxShadow: isMiddle
                    ? "0 20px 45px rgba(0,0,0,0.25)"
                    : "0 12px 30px rgba(0,0,0,0.08)",
                }}
              >
                {/*  EXTRA PADDING FOR ALL */}
                <div className="p-10 relative">
                  {/*  Quote Icon */}
                  <div
                    className="absolute top-6 right-6 text-5xl opacity-20"
                    style={{
                      color: isMiddle
                        ? theme.colors.contrast
                        : theme.colors.primary,
                    }}
                  >
                    “
                  </div>

                  {/*  Comment */}
                  <p
                    className="text-base mb-8 leading-relaxed"
                    style={{
                      color: isMiddle
                        ? theme.colors.contrast
                        : theme.colors.text,
                    }}
                  >
                    {testimonie.comment}
                  </p>

                  {/*  Client Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2"
                      style={{
                        borderColor: isMiddle
                          ? theme.colors.contrast
                          : theme.colors.primary,
                      }}
                    >
                      <img
                        src={testimonie.image}
                        alt={testimonie.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <h3
                        className="font-bold text-base"
                        style={{
                          color: isMiddle
                            ? theme.colors.contrast
                            : theme.colors.heading,
                        }}
                      >
                        {testimonie.name}
                      </h3>

                      <span
                        className="text-sm"
                        style={{
                          color: isMiddle
                            ? theme.colors.contrast
                            : theme.colors.text,
                        }}
                      >
                        {testimonie.position}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;
