import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const SkeletonWidget = ({ height = "6rem", width = "100%", rounded = "0.5rem" }) => {
  const { theme } = useTheme();
  const base = theme.colors.hero3 + "35"; // subtle gray

  return (
    <div
      className="animate-pulse"
      style={{
        height,
        width,
        borderRadius: rounded,
        backgroundColor: base,
      }}
    />
  );
};

export default SkeletonWidget;
