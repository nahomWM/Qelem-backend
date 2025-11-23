import React, { useState, useEffect } from "react";

const ScrollTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 100);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <a
      href="#"
      onClick={scrollToTop}
      className={`scroll-top d-flex align-items-center justify-content-center ${isVisible ? "active" : ""}`}
    >
      <i className="bi bi-arrow-up-short fs-3"></i>
    </a>
  );
};

export default ScrollTop;
