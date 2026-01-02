import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react"; // you can use any icon library

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll back to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
      <button
  onClick={scrollToTop}
  className="fixed bottom-6 right-6 p-3 rounded-full bg-red-600 text-white shadow-lg hover:bg-black transition duration-300 z-50"
>
  <ArrowUp size={20} />
</button>

      )}
    </>
  );
};

export default BackToTop;
