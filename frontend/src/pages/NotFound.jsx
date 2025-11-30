import React from "react";
import { Link } from "react-router-dom";
import { House, HelpCircle, TriangleAlert, ArrowRightCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const NotFound = () => {
  const { theme } = useTheme();
  return (
    <section className="min-h-screen flex items-center px-6 lg:px-12 py-16">
      <div className=" mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Illustration */}
          <div className="flex justify-center relative">
            <div className="relative">
            
              
              {/* Circles */}
              <div className="absolute -top-8 -left-10 w-30 h-30 bg-gray-100 rounded-full animate-bounce"></div>
              <div className="absolute top-20 -right-10 w-30 h-30 bg-green-100 rounded-full animate-ping"></div>
              <div className="absolute bottom-0 left-10 w-36 h-36 bg-green-200 rounded-full animate-bounce"></div>
              <TriangleAlert className=" w-42 h-42 animate-pulse"   style={{ color: theme.colors.primary }} />

            </div>
          </div>

          {/* Right Content */}
          <div className="text-center md:text-start">
            <span className="inline-block px-4 py-1 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
              Error
            </span>

            <h1 className="text-8xl font-extrabold  mb-2"  style={{ color: theme.colors.primary }}>404</h1>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>

            <p className="text-gray-600 max-w-md mb-8">
              The page you are looking for might have been removed, had its name
              changed, or is temporarily unavailable.
            </p>

            {/* Buttons */}
            <div className="md:w-[40%] text-center md:text-start  gap-4 mb-10">
              <Link
                to="/"
                className="flex items-center gap-2 bg-[#0b4e4e] text-white px-6 py-3 rounded-lg shadow hover:bg-[#093f3f] transition"
              >
                <House size={20} /> Back to Home
              </Link>
              

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default NotFound;
