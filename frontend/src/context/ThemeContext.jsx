import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
 
  // light theme    
  const lightTheme = {
    colors: {
      background: "#f1f5f4",
      text: "#212529",
      heading: "#2d465e",
      primary: "#0b4e4e",
      secondary_primary: "#306969d6",
      primaryHover: "#0b4e4ecb",
      surface: "#ffffff",
      contrast: "#ffffff",
      nav_bg : "#F0F4F4",
    },
  };

  // dark theme 
  const darkTheme = {
    colors: {
      background: "#0f172a",
      text: "#e5e7eb",
      heading: "#f8fafc",
      primary: "#14b8a6",
      primaryHover: "#0d9488",
      surface: "#1e293b",
      contrast: "#ffffff",
    },
  };

  const [theme, setTheme] = useState(lightTheme);

  //Theme switch function (optional but ready)
  const toggleTheme = () => {
    setTheme((prev) =>
      prev === lightTheme ? darkTheme : lightTheme
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook

export const useTheme = () => useContext(ThemeContext);
