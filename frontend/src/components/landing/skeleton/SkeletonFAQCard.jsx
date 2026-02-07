import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const SkeletonFAQCard = () => {
  const { theme } = useTheme();
  const base = theme.colors.hero3 + "35"; // subtle gray placeholder

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Categories Skeleton */}
      <div className="md:w-1/4 flex flex-col gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-10 rounded-md"
            style={{ backgroundColor: base }}
          />
        ))}
      </div>

      {/* Questions Skeleton */}
      <div className="md:w-3/4 flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-md p-4"
            style={{ backgroundColor: theme.colors.hero2 }}
          >
            <div
              className="h-6 w-3/4 rounded mb-2"
              style={{ backgroundColor: base }}
            />
            <div className="space-y-1">
              <div
                className="h-3 w-full rounded"
                style={{ backgroundColor: base }}
              />
              <div
                className="h-3 w-5/6 rounded"
                style={{ backgroundColor: base }}
              />
              <div
                className="h-3 w-4/6 rounded"
                style={{ backgroundColor: base }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonFAQCard;
