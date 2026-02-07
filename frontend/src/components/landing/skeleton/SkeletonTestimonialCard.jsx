import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const SkeletonTestimonialCard = () => {
  const { theme } = useTheme();
  const base = theme.colors.hero3 + "35"; // subtle gray for skeleton

  return (
    <div
      className="min-w-[340px] lg:min-w-[380px] rounded-2xl p-8 animate-pulse"
      style={{
        backgroundColor: "#fff",
        boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
      }}
    >
      {/* Quote icon */}
      <div
        className="absolute top-4 right-4 w-12 h-12 rounded-full"
        style={{ backgroundColor: base }}
      />

      {/* Title */}
      <div
        className="h-5 w-3/4 mb-4 rounded"
        style={{ backgroundColor: base }}
      />

      {/* Message */}
      <div className="space-y-2 mb-6">
        <div className="h-3 w-full rounded" style={{ backgroundColor: base }} />
        <div className="h-3 w-5/6 rounded" style={{ backgroundColor: base }} />
        <div className="h-3 w-4/6 rounded" style={{ backgroundColor: base }} />
      </div>

      {/* User */}
      <div className="flex items-center gap-4 mt-4">
        <div
          className="w-14 h-14 rounded-full"
          style={{ backgroundColor: base }}
        />
        <div className="flex flex-col gap-1">
          <div
            className="h-3 w-24 rounded"
            style={{ backgroundColor: base }}
          />
          <div
            className="h-2 w-16 rounded"
            style={{ backgroundColor: base }}
          />
        </div>
      </div>
    </div>
  );
};

export default SkeletonTestimonialCard;
