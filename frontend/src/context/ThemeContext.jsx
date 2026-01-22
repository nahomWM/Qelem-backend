import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
 
  // light theme    
  const lightTheme = {
    colors: {
      background: "#FFFFFF",
      text: "#212529",
      hero1: '#F0F5F7',
      hero2: '#EBF1FB',
      hero3: '#101922',
      heading2: '#2a2b34',
      heading: "#111827",
      primary: "#5963F3",
      secondary_primary: "#f1f5f4",
      primaryHover: "#0b4e4ecb",
      surface: "#202124",
      contrast: "#EBEBF1",
      nav_bg : "#F0F4F4",
      nav_text: '#868A9E',
      text2: '#EC8036',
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




// import { createContext, useContext, useState } from "react";

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
 
//   // light theme    
//   const lightTheme = {
//     colors: {
//       background: "#f1f5f4",
//       text: "#212529",
//       heading: "#2d465e",
//       primary: "#0b4e4e",
//       secondary_primary: "#306969d6",
//       primaryHover: "#0b4e4ecb",
//       surface: "#ffffff",
//       contrast: "#ffffff",
//       nav_bg : "#F0F4F4",
//     },
//   };

//   // dark theme 
//   const darkTheme = {
//     colors: {
//       background: "#0f172a",
//       text: "#e5e7eb",
//       heading: "#f8fafc",
//       primary: "#14b8a6",
//       primaryHover: "#0d9488",
//       surface: "#1e293b",
//       contrast: "#ffffff",
//     },
//   };

//   const [theme, setTheme] = useState(lightTheme);

//   //Theme switch function (optional but ready)
//   const toggleTheme = () => {
//     setTheme((prev) =>
//       prev === lightTheme ? darkTheme : lightTheme
//     );
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// // Custom hook

// export const useTheme = () => useContext(ThemeContext);
