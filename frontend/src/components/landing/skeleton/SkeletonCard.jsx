import React from "react";
import { useTheme } from "../../../context/ThemeContext.jsx";

const SkeletonCard = ({
  showImage = true,
  lines = 3,
  action = true,
}) => {
  const { theme } = useTheme();
  const base = theme.colors.hero3 + "35";

  return (
    <div
      className="rounded-2xl overflow-hidden animate-pulse p-4 space-y-4"
      style={{
        backgroundColor: theme.colors.background,
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      }}
    >
      {/* Image */}
      {showImage && (
        <div
          className="w-full h-40 rounded-xl"
          style={{ backgroundColor: base }}
        />
      )}

      {/* Title */}
      <div
        className="h-4 w-3/4 rounded"
        style={{ backgroundColor: base }}
      />

      {/* Text lines */}
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="h-3 rounded"
            style={{
              width: i === lines - 1 ? "80%" : "100%",
              backgroundColor: base,
            }}
          />
        ))}
      </div>

      {/* Action */}
      {action && (
        <div
          className="h-9 w-24 rounded-lg"
          style={{ backgroundColor: theme.colors.primary + "30" }}
        />
      )}
    </div>
  );
};

export default SkeletonCard;
