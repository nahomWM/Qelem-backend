import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";

import { Clock, ArrowRight, CheckCircle2, ChevronRight, Star, Archive, Play } from "lucide-react";
import { useTheme } from "../../../context/ThemeContext";

const CourseDetails_section = ({ course_detail }) => {
  const [openId, setOpenId] = useState(null);
  const { theme } = useTheme();

  useEffect(() => {
    GLightbox({ selector: ".glightbox" });
  }, []);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24" style={{ background: theme.colors.background }}>
      <div className="max-w-7xl mx-auto px-4">

        {/* TOP INFO BAR */}
        <div className="lg:w-[50%] mt-[-150px] mb-12 rounded-3xl shadow-lg px-6 py-4"
             style={{ background: theme.colors.contrast }}>
          <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-700 items-center justify-between">
            <div className="pt-4 md:py-0 flex flex-wrap gap-5">
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {course_detail.duration} Month
              </span>
              {/* <span className="flex items-center gap-2">
                <Archive size={16} />
                {course_detail.certification} 
              </span>
              <span className="flex items-center gap-2">
                <Star fill="gold" color="gold" size={20} />
                {course_detail.star} 
              </span> */}
            </div>

            <Link
              to={`/register`}
              className="w-full md:w-auto px-10 py-4 rounded-full font-semibold flex items-center justify-between transition"
              style={{
                backgroundColor: theme.colors.primary,
                color: theme.colors.contrast,
              }}
            >
              <span>Apply Now</span>
              <ArrowRight size={22} className="ml-4" />
            </Link>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-40">

          {/* RIGHT SIDE — STICKY & FIRST ON MOBILE */}
          <div className="lg:mt-[-250px] lg:w-[92%] order-1 lg:order-2 lg:sticky lg:top-28 self-start rounded-2xl shadow-xl lg:p-4"
               style={{ background: theme.colors.hero2 }}>

            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              {/* <img src={course_detail.image} alt={course_detail.title} className="w-full h-auto object-cover" /> */}

              {/* <a href={course_detail.video_link} className="glightbox absolute inset-0 flex items-center justify-center">
                <div className="play_btn w-16 h-16 rounded-full flex items-center justify-center hover:scale-110 transition"
                     style={{ backgroundColor: theme.colors.primary, color: theme.colors.contrast }}>
                  <Play size={30} fill="white" color="white"/>
                </div>
              </a> */}
            </div>

            <div className="p-4 space-y-5">
              <h3 className="text-2xl font-bold" style={{ color: theme.colors.heading }}>
                {course_detail.title}
              </h3>

              <p className="text-sm leading-relaxed" style={{ color: theme.colors.nav_text }}>
                {course_detail.fullDescription || course_detail.shortDescription}
              </p>

              <h6 className="font-semibold" style={{ color: theme.colors.heading }}>Skills You Will Learn</h6>
              <ul className="grid grid-cols-2 gap-3 text-sm">
                {(course_detail.skills || []).map((skill, index) => (
                  <li key={index} className="flex items-center gap-2" style={{ color: theme.colors.nav_text }}>
                    <CheckCircle2 size={16} className="text-green-600" />
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="lg:flex lg:flex-row space-y-4 justify-between">
                <h2 className="text-lg">
                  <span className="font-bold text-gray-600">Duration</span> : {course_detail.duration} Month
                </h2>
                <h2 className="text-lg">
                  <span className="font-bold text-2xl" style={{ color: theme.colors.primary }}>
                    {course_detail.price} ETB
                  </span> / Month
                  {/* <br/> <span className="text-red-500 text-sm">Was : {course_detail.price.was} ETB / Month</span> */}
                </h2>
              </div>

              <Link
                to={`/register`}
                className="w-full md:w-auto px-10 py-4 rounded-lg font-semibold flex items-center justify-between transition"
                style={{ backgroundColor: theme.colors.primary, color: theme.colors.contrast }}
              >
                <span>Apply Now</span>
                <ArrowRight size={22} className="ml-4" />
              </Link>
            </div>
          </div>

          {/* LEFT SIDE — SCROLLABLE */}
          <div className="px-3 order-2 lg:order-1 space-y-10">
            <h2 className="text-3xl font-bold" style={{ color: theme.colors.heading }}>
              Course Description
            </h2>

            <p className="text-sm leading-relaxed" style={{ color: theme.colors.nav_text }}>
              {course_detail.fullDescription || course_detail.shortDescription}
            </p>

            {/* Outline */}
            {/* <div className="mt-20">
              <h2 className="text-3xl font-bold" style={{ color: theme.colors.heading }}>
                Course Outline
              </h2>
              {(course_detail.courseOutline || []).map((item, index) => (
                <div key={index} className="rounded-xl shadow p-5 cursor-pointer" style={{ background: theme.colors.hero2 }}>
                  <div onClick={() => toggleFAQ(index)} className="flex items-center justify-between">
                    <h3 className="font-semibold" style={{ color: theme.colors.heading }}>Term {index + 1}</h3>
                    <ChevronRight size={20} style={{ color: theme.colors.heading }}
                      className={`transition ${openId === index ? "rotate-90" : ""}`} />
                  </div>
                  {openId === index && (
                    <div className="mt-3 text-sm" style={{ color: theme.colors.nav_text }}>{item}</div>
                  )}
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseDetails_section;






// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import GLightbox from "glightbox";
// import "glightbox/dist/css/glightbox.css";

// import {
//   Clock,
  
//   ArrowRight,
//   CheckCircle2,
//   ChevronRight,
//   Star,
//   Archive,
//   Play,
// } from "lucide-react";

// import { assets } from "../../../assets/assets";
// import { useTheme } from "../../../context/ThemeContext";

// const CourseDetails_section = ({ course_detail }) => {
//   const [openId, setOpenId] = useState(null);
//   const { theme } = useTheme();

//   useEffect(() => {
//     GLightbox({ selector: ".glightbox" });
//   }, []);

//   const toggleFAQ = (id) => {
//     setOpenId(openId === id ? null : id);
//   };

//   return (
//     <section className="py-24 "
//       style={{ background: theme.colors.background }}
//       >
//       <div className="max-w-7xl mx-auto px-4">

//         {/* TOP INFO BAR */}
//         <div
//           className="lg:w-[50%] mt-[-150px] mb-12 rounded-3xl shadow-lg px-6 py-4"
//           style={{ background: theme.colors.contrast }}
//         >
//           <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-700 items-center justify-between">
//             <div className="pt-4 md:py-0 flex flex-wrap gap-5">
//               <span className="flex items-center gap-2">
//                 <Clock size={16} />
//                 {course_detail.duration} Month
//               </span>
//               <span className="flex items-center gap-2">
//                 <Archive size={16} />
//                 {course_detail.certification} 
//               </span>
//               <span className="flex items-center gap-2">
//                 <Star fill="gold" color="gold" size={20} />
//                 {course_detail.star} 
//               </span>
//             </div>

//             <Link
//              to={`/register`}
//               className="w-full md:w-auto px-10 py-4 rounded-full font-semibold flex items-center justify-between transition"
//               style={{
//                 backgroundColor: theme.colors.primary,
//                 color: theme.colors.contrast,
//               }}
//             >
//               <span>Apply Now</span>
//               <ArrowRight size={22} className="ml-4" />
//             </Link>
//           </div>
//         </div>

//         {/* MAIN GRID */}
//         <div className="grid grid-cols-1   lg:grid-cols-2 gap-10 md:gap-40">

//           {/* RIGHT SIDE — STICKY & FIRST ON MOBILE */}
//           <div className="lg:mt-[-250px]  lg:w-[92%] order-1 lg:order-2 lg:sticky lg:top-28 self-start rounded-2xl shadow-xl lg:p-4 space-y-6"
//               style={{ background: theme.colors.hero2 }}          
//           >

//             <div className="relative rounded-2xl overflow-hidden shadow-lg">
//               <img
//                 src={course_detail.image}
//                 alt={course_detail.name}
//                 className="w-full h-auto object-cover"
//               />

//               <a
//                 href={course_detail.video_link}
//                 className="glightbox absolute inset-0 flex items-center justify-center"
//               >
//                 <div className="play_btn w-16 h-16 rounded-full  flex items-center justify-center hover:scale-110 transition"
//                  style={{
//                     backgroundColor: theme.colors.primary,
//                     color: theme.colors.contrast,
//                    }}
//                   >
//                   <Play size={30} fill="white" color="white"/>
//                 </div>
//               </a>
//             </div>

//             <div className="p-4 space-y-5">
//               <h3 className="text-2xl font-bold "
//                 style={{ color: theme.colors.heading }}
//               >
//                 {course_detail.name}
//               </h3>

//               <p className=" text-sm leading-relaxed"
//                 style={{ color: theme.colors.nav_text }}
//               >
//                 {course_detail.description}
//               </p>

//               <h6 className="font-semibold" style={{ color: theme.colors.Heading }}>Skills You Will Learn</h6>

//               <ul className="grid grid-cols-2 gap-3 text-sm">
//                 {course_detail.skills.map((skill, index) => (
//                   <li key={index} className="flex items-center gap-2 " style={{ color: theme.colors.nav_text }}>
//                     <CheckCircle2 size={16} className="text-green-600" />
//                     {skill}
//                   </li>
//                 ))}
//               </ul>
              
//               <div className="lg:flex lg:flex-row space-y-4 justify-between">
//                 <h2 className="text-lg"><span className="font-bold text-gray-600">Duration</span> : {course_detail.duration} Month</h2>
//                 <h2 className="text-lg"
                 
//                 ><span className="font-bold text-2xl"
//                 style={{
//                       color: theme.colors.primary,
//                     }}
//                 >{course_detail.price.now} ETB</span>   / Month <br/> <span className="text-red-500 text-sm">Was : {course_detail.price.was} ETB / Month</span> </h2>
//               </div>
//               <Link
//                 to={`/register`}
//                   className="w-full md:w-auto px-10 py-4 rounded-lg font-semibold flex items-center justify-between transition"
//                   style={{
//                     backgroundColor: theme.colors.primary,
//                     color: theme.colors.contrast,
//                   }}
//                 >
//               <span>Apply Now</span>
//               <ArrowRight size={22} className="ml-4" />
//             </Link>
//             </div>
//           </div>

//           {/* ✅ LEFT SIDE — SCROLLABLE */}
//           <div className="px-3 order-2 lg:order-1 space-y-10">
//             <h2 className="text-3xl font-bold "
//              style={{ color: theme.colors.heading }}
//             >
//               Course Description
//             </h2>

//             <p className="text-sm leading-relaxed"
//              style={{ color: theme.colors.nav_text }}
//             >
//               {course_detail.description}
//             </p>

//             <ul className="space-y-3 text-sm">
//               {[
//                 "Modern classrooms with smart technology",
//                 "Specialized research laboratories",
//                 "Collaborative study spaces",
//                 "Advanced technology centers",
//               ].map((item, i) => (
//                 <li key={i} className="flex items-center gap-2 "
//                   style={{ color: theme.colors.nav_text }}
//                 >
//                   <CheckCircle2 size={16} className="text-green-600" />
//                   {item}
//                 </li>
//               ))}
//             </ul>

//             {/* FAQ SECTION */}
//             <div className="mt-20">
//               <div className="text-start mb-10">
//                 <h2 className="text-3xl font-bold "
//                   style={{ color: theme.colors.heading }}
//                 >
//                   Course Outline
//                 </h2>
//                 <p className=" mt-2"
//                  style={{ color: theme.colors.nav_text }}
//                 >
//                   Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
//                 </p>
//               </div>

//               <div className="space-y-4">
//                 {course_detail.outline.map((item) => (
//                   <div
//                     key={item.id}
//                     className=" rounded-xl shadow p-5 cursor-pointer"
//                       style={{ background: theme.colors.hero2 }}
//                   >
//                     <div
//                       onClick={() => toggleFAQ(item.id)}
//                       className="flex items-center justify-between"
//                     >
//                       <h3 className="font-semibold "
//                         style={{ color: theme.colors.heading }}
//                       >
//                         {item.term}
//                       </h3>

//                       <ChevronRight
//                         size={20}
//                         style={{ color: theme.colors.heading }}
//                         className={`transition  ${
//                           openId === item.id
//                             ? "rotate-90 "
//                             : ""
//                         }`}
//                       />
//                     </div>

//                     {openId === item.id && (
//                       <div className="mt-3 text-sm "
//                         style={{ color: theme.colors.nav_text }}
//                       >
//                         {item.content}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//         </div>

        

//       </div>
//     </section>
//   );
// };

// export default CourseDetails_section;
