import React from "react";
import { useTheme } from "../../context/ThemeContext";

const Page_Title = ({subtitle_description="" ,subtitile="" ,title, description }) => {
  const { theme } = useTheme();
return (
    <div
      className="page-title  px-5 lg:px-32  pt-32 pb-25"
      style={{
         backgroundColor: theme.colors.hero3,
        color: theme.colors.contrast,
      }}
    >
      <div className=" items-center justify-center text-center container px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title} </h1>
        {description && (
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            {description}
          </p>
        )}
       
      </div>
       <div className=" space-y-3">
        <h3 className="text-4xl font-bold">{subtitile}</h3>
        <p className="lg:w-[50%]">{subtitle_description} </p>
       </div>
    </div>
  );
};

export default Page_Title;
