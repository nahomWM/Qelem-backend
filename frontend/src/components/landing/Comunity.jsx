import React from "react";
import { Send,Linkedin,Youtube,Twitter,Instagram,} from "lucide-react";
import { assets } from "../../assets/assets";
import { useTheme } from "../../context/ThemeContext";

const Comunity = () => {

  const { theme } = useTheme();
    
  return (
    <section className="comunity relative overflow-visible py-10"
     style={{ backgroundColor: theme.colors.background }}
    >
      {/* Main Card */}
      <div
        className="
          relative
          rounded-2xl
         
          flex flex-col lg:flex-row items-start lg:items-center
          gap-8 lg:gap-16
          px-6 lg:px-12
          py-10
          mx-2
          lg:mx-15
        "
        style={{
          background: `linear-gradient(to right, ${theme.colors.hero3}, ${theme.colors.primary})`,
        }}
      >
        {/* Left Content */}
        <div className=" flex-1 z-10 text-white space-y-6">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold leading-tight">
            Join our tech community now
          </h1>

          <p className="text-base md:text-lg text-gray-200 max-w-prose">
            Connect with developers, participate in hackathons, learn new skills,
            and grow your tech network. Don’t miss out!
          </p>

          {/* Social Icons
          <div className="flex items-center gap-4 pt-2">
            {[Send, Linkedin, Youtube, Twitter, Instagram].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="cursor-pointer hover:text-gray-300 transition"
                >
                  <Icon size={26} />
                </div>
              )
            )}
          </div> */}

         <button
            type="button"
             className="inline-flex items-center gap-2 mt-6 font-semibold text-lg px-10 py-3 rounded-full shadow-lg transition hover:scale-105"
            style={{
              backgroundColor: theme.colors.primary,
              color: theme.colors.contrast,
            }}
            onClick={() => (window.location.href = "/register/investor")}
            >
            Join Now
            <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="community-btn-icon"
            >
                <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                />
            </svg>
          </button>

        </div>

        {/* Spacer */}
        <div className="flex-1 hidden lg:block" aria-hidden="true" />

        {/*  Absolute Image */}
        <div
          className="pointer-events-none absolute
            right-0
            bottom-0
            z-0
            overflow-visible
            flex
            items-end
            justify-end
            pr-0
            pb-0
          "
        >
          <img
            src={assets.comunity2}
            alt="community artwork"
            className="
              max-w-[45vw]
              md:max-w-[37%]
              
              w-auto
              h-auto
              block
              drop-shadow-2xl
            "
            style={{ display: "block" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Comunity;
