import React from "react";
import { useTheme } from "../../context/ThemeContext";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  const { theme } = useTheme();

  return (
    <section className="py-24">
      <div
        className="max-w-7xl mx-auto md:rounded-3xl  p-10 md:p-23"
        style={{ backgroundColor: theme.colors.hero3 }}
      >
        <div className="grid gap-12 md:grid-cols-3 items-center">
          {/* LEFT — 1/3 */}
          <div
            className="md:col-span-1 space-y-5"
            style={{ color: theme.colors.contrast }}
          >
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
              How It Works
            </h1>

            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: theme.colors.nav_text }}
            >
              Learn in a simple, structured way — from registration to
              certification — guided by industry-ready instructors.
            </p>

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg transition-all hover:scale-105"
              style={{
                backgroundColor: theme.colors.primary,
                color: theme.colors.contrast,
              }}
            >
              Browse Courses →
            </Link>
          </div>

          {/* RIGHT — 2/3 */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-6">
            {/* STEP CARD */}
            {[
              {
                step: "Step 1",
                title: "Register",
                desc: "Register or apply for a course that fits your learning goals.",
              },
              {
                step: "Step 2",
                title: "Complete Your Course",
                desc: "Learn through structured lessons, assignments, and hands-on projects.",
              },
              {
                step: "Step 3",
                title: "Get Certified",
                desc: "Pass the final exam and earn your official certificate.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-2xl flex-1 transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: theme.colors.contrast }}
                >
                  {item.step}
                </h3>

                <div className="h-[1px] w-full bg-gray-600 mb-4" />

                <h4
                  className="text-sm font-semibold mb-2"
                  style={{ color: theme.colors.contrast }}
                >
                  {item.title}
                </h4>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: theme.colors.nav_text }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
