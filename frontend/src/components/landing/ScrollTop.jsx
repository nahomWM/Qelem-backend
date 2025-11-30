import { ArrowBigDown, ArrowBigUp, ArrowUp, SquareArrowOutUpLeft } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useLocation } from "react-router-dom";


export const ScrollToTop = () => {
   const {pathname} = useLocation();

   useEffect(()=> {
     window.scrollTo({
      top: 0,
      behavior: "smooth",
   });
   }, [pathname])

   return null;
};

const ScrollTop = () => {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 100);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
   
  const { theme } = useTheme();

  return (
    <a
      href="#"
      onClick={scrollToTop}
      className={`scroll-top p-2 d-flex align-items-center  justify-content-center ${isVisible ? "active" : ""}`}
      style={{
          backgroundColor: theme.colors.primary,
          color: theme.colors.contrast,
        }}
    >
      <ArrowUp  size={22}  />
      
    </a>
  );
};

export default ScrollTop;
