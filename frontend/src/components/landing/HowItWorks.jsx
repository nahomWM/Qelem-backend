import React from 'react'
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
 const { theme } = useTheme();
   return (
     <div
      style={{ backgroundColor: theme.colors.background }}
      className='py-20'
     >
       <div className="lg:flex gap-20 px-0 text-start ">
        
            <img src="./demo2.png" className="w-[700px] h-auto" />
            <div>
            
           <h2
             className="text-3xl md:text-4xl font-bold mb-10 tracking-wide"
             style={{ color: theme.colors.heading }}
           >
             How It Works
           </h2>
             <h2
             className="text-xl md:text-2xl font-semibold tracking-wide"
             style={{ color: theme.colors.heading }}
           >
             1 : Register
           </h2> 
           
          
           <p
             className="max-w-2xl mx-auto text-lg"
             style={{ color: theme.colors.nav_text }}
           >
            Register or apply for a course

           </p> 
           <Link
            to="/courses"
            className="inline-flex items-center gap-2 mt-3 font-semibold text-md px-8 py-2 rounded-xl shadow-lg transition hover:scale-105"
            style={{
              backgroundColor: theme.colors.primary,
              color: theme.colors.contrast,
            }}
          >
            Browse Courses
           
          </Link>
           <div className='mt-10'>
                  <h2 className="text-xl md:text-2xl font-semibold  tracking-wide" style={{ color: theme.colors.heading }}>
                    2 : Complet Your Course
                   </h2> 
        
                <p
                    className="max-w-2xl mx-auto text-lg"
                    style={{ color: theme.colors.nav_text }}
                >
                  Take the course content and do all assignment and projects prperly with instructor guide .
                </p> 
           </div>
            <div className='mt-10'>
                  <h2
             className="text-xl md:text-2xl font-semibold  tracking-wide"
             style={{ color: theme.colors.heading }}
           >
             3 : Get Certified
           </h2> 
        
                <p
                    className="max-w-2xl mx-auto text-lg"
                    style={{ color: theme.colors.nav_text }}
                >
                   By completing the whole course content and pass for the certification exam you will be certified to the course you enrolled.
                </p> 
           </div>
           
          
        </div>
        
         </div>
     </div>
   )
}
 
export default HowItWorks
