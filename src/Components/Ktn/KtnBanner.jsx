import React, { useEffect, useState } from "react";

const messages = [
  "Sharing stories that inspire what’s next.",
  "Get weekly marketing strategy assets for ₦4800/month—crafted for relevance, revenue, and reach.",
  "Subscribe Now and Enjoy Unlimited Access.",
  "The Hub for Builders of Tomorrow",
];

const KtnBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false); // start fade/slide out

      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % messages.length);
        setAnimate(true); // start fade/slide in
      }, 300); // match transition duration
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#C92A2A] text-white text-center py-4 px-4 overflow-hidden">
      <div
        className={`inline-block transition-all duration-500 ease-in-out transform ${
          animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
        key={currentIndex}
      >
<p className="text-xs sm:text-base font-medium whitespace-normal text-center sm:text-center">
          {messages[currentIndex]}
        </p>
      </div>
    </div>
  );
};

export default KtnBanner;
