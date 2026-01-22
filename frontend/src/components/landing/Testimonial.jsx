import React from "react";
import { motion } from "framer-motion";
import testimonies from "../../assets/data/testimonies.js";
import { useTheme } from "../../context/ThemeContext.jsx";

const Testimonial = () => {
  const { theme } = useTheme();

  // Duplicate for seamless loop
  const items = [...testimonies, ...testimonies];

  return (
    <section
      id="testimonials"
      className="py-24 overflow-hidden"
      style={{ backgroundColor: theme.colors.hero2 }}
    >
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl font-bold mb-3"
            style={{ color: theme.colors.surface }}
          >
            Testimonials From Our Customers
          </h2>
          <p
            className="text-sm"
            style={{ color: theme.colors.nav_text }}
          >
            Lorem ipsum dolor sit amet elit, sed do eiusmod tempor
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          <motion.div
            className="flex gap-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {items.map((item, index) => {
              const isCenter = index % testimonies.length === 1;

              return (
                <div
                  key={index}
                  className={`min-w-[340px] lg:min-w-[380px] rounded-2xl relative ]
                  }`}
                  style={{
                    backgroundColor: "#fff",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                  }}
                >
                  <div className="p-10">
                    {/* Quote */}
                    <span
                      className="absolute top-8 right-10 text-6xl font-bold"
                      style={{ color: "#EEF1F6" }}
                    >
                      “
                    </span>

                    {/* Title */}
                    <h3
                      className="text-lg font-semibold mb-4"
                      style={{ color: theme.colors.primary }}
                    >
                      {item.title || "Great quality!"}
                    </h3>

                    {/* Comment */}
                    <p
                      className="text-sm leading-relaxed mb-10"
                      style={{ color: theme.colors.nav_text }}
                    >
                      {item.comment}
                    </p>

                    {/* User */}
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                      <div>
                        <h4
                          className="font-semibold text-sm"
                          style={{ color: theme.colors.surface }}
                        >
                          {item.name}
                        </h4>
                        <span
                          className="text-xs"
                          style={{ color: theme.colors.nav_text }}
                        >
                          {item.position}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
