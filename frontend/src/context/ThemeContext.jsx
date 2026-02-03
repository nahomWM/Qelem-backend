import { createContext, useState, useContext, useEffect } from "react";

// Create context
const ThemeContext = createContext(null);

// LIGHT THEME
const lightTheme = {
  name: "light",
  colors: {
    background: "#FFFFFF",
    text: "#212529",
    hero1: "#F0F5F7",
    hero2: "#EBF1FB",
    hero3: "#101922",
    heading: "#111827",
    heading2: "#2a2b34",
    primary: "#5963F3",
    secondary_primary: "#f1f5f4",
    primaryHover: "#0b4e4ecb",
    surface: "#202124",
    contrast: "#EBEBF1",
    nav_bg: "#F0F4F4",
    nav_text: "#868A9E",
    text2: "#EC8036",
  },
};

// DARK THEME
const darkTheme = {
  name: "dark",
  colors: {
    background: "#0F172A",
    text: "#E5E7EB",
    hero1: "#020617",
    hero2: "#020617",
    hero3: "#020617",
    heading: "#F9FAFB",
    heading2: "#E5E7EB",
    primary: "#6366F1",
    secondary_primary: "#1E293B",
    primaryHover: "#818CF8",
    surface: "#020617",
    contrast: "#020617",
    nav_bg: "#020617",
    nav_text: "#CBD5E1",
    text2: "#F59E0B",
  },
};

// ThemeProvider
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    setTheme(saved === "dark" ? darkTheme : lightTheme);
    setIsInitialized(true);
  }, []);

  // Apply theme changes
  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem("theme", theme.name);

    if (theme.name === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme, isInitialized]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prev) =>
      prev.name === "light" ? darkTheme : lightTheme
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
