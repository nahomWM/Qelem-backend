import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { assets } from "../../assets/assets";


const Hero = () => {
  const { theme } = useTheme();

  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background: `linear-gradient(to right, ${theme.colors.hero1}, ${theme.colors.hero2})`,
      }}
    >
       {/* Decorative Glow Circles
      <div
        className="absolute bottom-0 left-0 w-15 h-15 rounded-full blur-xl"
        style={{ backgroundColor: theme.colors.primary, opacity: 0.1 }}
      ></div>

      <div
        className="absolute bottom-16 right-16 w-32 h-32 rounded-full blur-xl"
        style={{ backgroundColor: theme.colors.contrast, opacity: 0.1 }}
      ></div>

      <div
        className="absolute top-1/2 right-0 w-40 h-40 rounded-full blur-2xl"
        style={{ backgroundColor: theme.colors.contrast, opacity: 0.05 }}
      ></div> */}

      {/*  Hero Content */}
      <div className="justify-center text-center md:text-start relative z-10  mx-auto flex flex-col-reverse md:flex-row items-center lg:items-start gap-10 lg:gap-0 py-20  lg:w-[90%] ">

        {/*  Left Content */}
        <div className="flex-1  p-5 md:pt-26 space-y-5">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl font-bold leading-tight "
            style={{ color: theme.colors.heading }}
          >
            Qelem Technologies
          </h1>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-3xl  leading-tight"
            style={{ color: theme.colors.heading2 }}
          >
            Empowering Futures Through Education
          </h1>

          <p
            className="text-md md:text-lg max-w-2xl"
            style={{ color: theme.colors.nav_text, opacity: 0.9 }}
          >
            Discover innovative startups and make a real impact by funding the future nnovative startups and make the future nnovative startups and make the future nnovative startups and make.
          </p>

        <div className="lg:space-x-5">

           <Link
            to="/courses"
            className="inline-flex items-center gap-2 mt-6 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition hover:scale-105"
            style={{
              backgroundColor: theme.colors.primary,
              color: theme.colors.contrast,
            }}
          >
            Browse Courses
           
          </Link>
          
          <Link
            to="/register"
            className="inline-flex items-center gap-2 mt-6 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition hover:scale-105"
            style={{
              backgroundColor: theme.colors.hero2,
              color: theme.colors.surface,
            }}
          >
            Apply Now
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

         
           </div>
        </div>

        {/*  Right Image */}
        <div className="bottom-0 flex-1 flex justify-center lg:justify-end">
          <img
            src="./ai3.png"
            // src={assets.comunity2}
            alt="Hero illustration"
            className="w-full lg:w-[650px] h-auto drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
