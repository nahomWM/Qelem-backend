import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assets } from "../../assets/assets";
import { useTheme } from "../../context/ThemeContext";

const slides = [
  {
    tag: "Frontend Web Development",
    image: "/im2.png",
    title: "Build Stunning Interfaces That Users Love",
    description:
      "Learn modern frontend development with real projects. Master HTML, CSS, JavaScript, React, and design systems used by top tech companies.",
  },
  {
    tag: "Backend Web Development",
    image: "/im1.webp",
    title: "Power the Web From Behind the Scenes",
    description:
      "Become a skilled backend developer by building secure APIs, databases, and scalable server-side applications using real-world tools.",
  },
  // {
  //   tag: "Full Stack Web Development",
  //   image: assets.comunity2,
  //   title: "Become a Complete Developer for the Next Tech Generation",
  //   description:
  //     "From frontend to backend, gain the skills to build full production-ready applications and launch your career with confidence.",
  // },
];


export default function HeroS() {
  const [index, setIndex] = useState(0);
  const { theme } = useTheme();

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () =>
    setIndex((index - 1 + slides.length) % slides.length);
  const next = () => setIndex((index + 1) % slides.length);

  return (
    <div className="mt-20 lg:mx-4 mx-auto max-w-9xl  px-6 py-10 "  style={{ backgroundColor: theme.colors.background }}>
    <div
        className="relative rounded-2xl overflow-hidden text-white"
        style={{
          background: `linear-gradient(
            90deg,
            ${theme.colors.hero3},
            ${theme.colors.hero1}
          )`,
        }}
      >

        {/* Slides */}
        <div
          className="lg:mx-10 flex transition-transform duration-700"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="min-w-full grid grid-cols-1 md:grid-cols-2 items-center min-h-[320px]"
            >
              {/* Left */}
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-2 text-sm text-yellow-400 font-semibold mb-4">
                  ⭐ {slide.tag}
                </div>

                <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                  {slide.title}
                </h1>

                <p className="text-gray-300 mt-4 max-w-md">
                  {slide.description}
                </p>

                <button  style={{ backgroundColor: theme.colors.primary }} className="mt-6 inline-flex items-center gap-2  transition px-6 py-3 rounded-lg font-medium">
                  Apply Now →
                </button>
              </div>

              {/* Right Visual */}
              <div className="relative hidden md:flex items-center justify-center">
                <img src={slide.image} className="max-w-[700px]" />
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-2 rounded-full"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-2 rounded-full"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Tabs / Dots */}
      <div className="flex justify-center gap-2 mt-4">
      {slides.map((_, i) => (
        <button
          key={i}
          onClick={() => setIndex(i)}
          className={`h-1.5 rounded-full transition-all ${
            index === i ? "w-8" : "w-4"
          }`}
          style={{
            backgroundColor:
              index === i
                ? theme.colors.primary
                : theme.colors.contrast,
          }}
        />
      ))}
    </div>

    </div>
  );
}








// import React from "react";
// import { Link } from "react-router-dom";
// import { useTheme } from "../../context/ThemeContext";
// import { assets } from "../../assets/assets";


// const Hero = () => {
//   const { theme } = useTheme();

//   return (
//     <section
//       className="relative overflow-hidden text-white"
//       style={{
//         background: `linear-gradient(to right, ${theme.colors.hero1}, ${theme.colors.hero2})`,
//       }}
//     >
//        {/* Decorative Glow Circles
//       <div
//         className="absolute bottom-0 left-0 w-15 h-15 rounded-full blur-xl"
//         style={{ backgroundColor: theme.colors.primary, opacity: 0.1 }}
//       ></div>

//       <div
//         className="absolute bottom-16 right-16 w-32 h-32 rounded-full blur-xl"
//         style={{ backgroundColor: theme.colors.contrast, opacity: 0.1 }}
//       ></div>

//       <div
//         className="absolute top-1/2 right-0 w-40 h-40 rounded-full blur-2xl"
//         style={{ backgroundColor: theme.colors.contrast, opacity: 0.05 }}
//       ></div> */}

//       {/*  Hero Content */}
//       <div className="justify-center text-center md:text-start relative z-10  mx-auto flex flex-col-reverse md:flex-row items-center lg:items-start gap-10 lg:gap-0 py-20  lg:w-[90%] ">

//         {/*  Left Content */}
//         <div className="flex-1  p-5 md:pt-26 space-y-5">
//           <h1
//             className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl font-bold leading-tight "
//             style={{ color: theme.colors.heading }}
//           >
//             Qelem Technologies
//           </h1>
//           <h1
//             className="text-4xl sm:text-5xl md:text-6xl lg:text-3xl  leading-tight"
//             style={{ color: theme.colors.heading2 }}
//           >
//             Empowering Futures Through Education
//           </h1>

//           <p
//             className="text-md md:text-lg max-w-2xl"
//             style={{ color: theme.colors.nav_text, opacity: 0.9 }}
//           >
//             Discover innovative startups and make a real impact by funding the future nnovative startups and make the future nnovative startups and make the future nnovative startups and make.
//           </p>

//         <div className="lg:space-x-5">

//            <Link
//             to="/courses"
//             className="inline-flex items-center gap-2 mt-6 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition hover:scale-105"
//             style={{
//               backgroundColor: theme.colors.primary,
//               color: theme.colors.contrast,
//             }}
//           >
//             Browse Courses
           
//           </Link>
          
//           <Link
//             to="/register"
//             className="inline-flex items-center gap-2 mt-6 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition hover:scale-105"
//             style={{
//               backgroundColor: theme.colors.hero2,
//               color: theme.colors.surface,
//             }}
//           >
//             Apply Now
//             <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
//               <path
//                 d="M5 12H19M19 12L12 5M19 12L12 19"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </Link>

         
//            </div>
//         </div>

//         {/*  Right Image */}
//         <div className="bottom-0 flex-1 flex justify-center lg:justify-end">
//           <img
//             src="./ai3.png"
//             // src={assets.comunity2}
//             alt="Hero illustration"
//             className="w-full lg:w-[650px] h-auto drop-shadow-2xl"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
