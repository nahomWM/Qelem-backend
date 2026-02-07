import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext.jsx";
import SkeletonTestimonialCard from "./skeleton/SkeletonTestimonialCard.jsx";

const Testimonial = () => {
  const { theme } = useTheme();
  const [testimonies, setTestimonies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch(
          "https://qelem-backend.onrender.com/api/testimonials"
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error("Failed to fetch testimonials");
        }

        setTestimonies(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  // if (loading || testimonies.length === 0) return null;
if (loading) {
  const skeletonItems = Array.from({ length: 5 }); // number of cards to show
  return (
    <section
      id="testimonials"
      className="py-24 overflow-hidden"
      style={{ backgroundColor: theme.colors.hero2 }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="h-7 w-1/3 mx-auto mb-3 rounded" style={{ backgroundColor: theme.colors.hero3 + "35" }} />
          <div className="h-4 w-1/4 mx-auto rounded" style={{ backgroundColor: theme.colors.hero3 + "25" }} />
        </div>

        <div className="relative">
          <motion.div
            className="flex gap-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          >
            {skeletonItems.map((_, i) => (
              <SkeletonTestimonialCard key={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

  // Duplicate for seamless loop (same as before)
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
            What our learners say about Qelem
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
            {items.map((item, index) => (
              <div
                key={index}
                className="min-w-[340px] lg:min-w-[380px] rounded-2xl relative"
                style={{
                  backgroundColor: "#fff",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                  border: item.highlight
                    ? `2px solid ${theme.colors.primary}`
                    : "none",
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

                  {/* Title (optional) */}
                  <h3
                    className="text-lg font-semibold mb-4"
                    style={{ color: theme.colors.primary }}
                  >
                    Highly Recommended
                  </h3>

                  {/* Comment */}
                  <p
                    className="text-sm leading-relaxed mb-10"
                    style={{ color: theme.colors.nav_text }}
                  >
                    {item.message}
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
                        {item.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
