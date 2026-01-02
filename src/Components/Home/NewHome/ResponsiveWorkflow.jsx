import { useState, useEffect } from "react";
import MobileWorkflow from "./MobileWorkflow";
import DesktopWorkflow from "./DesktopWorkflow";

const ResponsiveCarousel = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile ? <MobileWorkflow /> : <DesktopWorkflow />;
};

export default ResponsiveCarousel;
