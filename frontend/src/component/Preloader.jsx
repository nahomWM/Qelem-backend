import React, { useEffect, useState } from "react";

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const handleLoad = () => {
      setLoading(false);
    };

    window.addEventListener("load", handleLoad);

    return () => {
      // Cleanup 
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!loading) return null; 

  return (
    <div id="preloader">
      
    </div>
  );
};

export default Preloader;
