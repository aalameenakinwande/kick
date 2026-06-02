import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Icon2 from "../../../Images/parthners/wealthywomen.webp";
import Icon3 from "../../../Images/parthners/largobb.png";
import Icon4 from "../../../Images/parthners/rjenb.png";
import Icon7 from "../../../Images/parthners/humanlifeb.png";
import Icon8 from "../../../Images/parthners/StegLogo-removebg-preview.png";
import Icon9 from "../../../Images/parthners/tlc.png";
import Gustav from "../../../Images/parthners/PHOTO-2024-05-01-21-33-18-removebg-preview.png";
import "./HomeHero.css";

const HomeHero = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section
      className="relative flex flex-col items-center justify-center text-center px-6 py-24 md:py-40 lg:py-40 font-playfair"
      style={{
        background: "linear-gradient(135deg, #0c145b, #737373, #002772)",
      }}
    >
      <div data-aos="fade-up" className="text-white">
        {/* <h1 className="text-3xl md:text-5xl lg:text-8xl font-bold mb-10 max-w-6xl mx-auto mt-10 md:mt-0">
          Executive Marketing and Communication for Market Leaders{" "}
        </h1> */}

<h1 className="text-3xl md:text-5xl lg:text-8xl font-bold mb-10 max-w-8xl mx-auto mt-10 md:mt-0">
  Digital marketing infrastructure {" "}
  <br className="hidden lg:block" />
  for market leaders
</h1>


        <p className="text-lg md:text-xl lg:text-3xl mb-12 max-w-4xl mx-auto">
          Industry leaders shape markets with narrative. We engineer the
          strategy, systems, and content behind their voice.{" "}
        </p>
        <a
          href="https://www.linkedin.com/in/kalukalu1/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg bg-[#1d3072] text-white sm:text-base md:text-md 2xl:text-2xl px-4 py-3 lg:px-5 lg:py-3 rounded-md transition duration-300 will-change-transform hover:bg-[#949a84] hover:text-black hover:scale-105"
        >
        Explore
        </a>
      </div>

      <div className="w-full max-w-6xl bg-opacity-90 py-6 px-4 mt-10 md:mt-16 2xl:mt-18 overflow-hidden">
        <div className="flex items-center gap-10 md:gap-20 animate-marquee">
          {[...Array(20)].map((_, repeatIndex) =>
            [Icon2, Icon3, Icon4, Icon7, Gustav, Icon8, Icon9].map(
              (icon, index) => {
                // Set default size
                let sizeClass = "w-20 md:w-26";

                // Reduce size for Icon7 & Icon4
                if (icon === Icon7 || icon === Icon4)
                  sizeClass = "w-10 md:w-12";

                // Increase size for Icon9
                if (icon === Icon9) sizeClass = "w-12 md:w-26";
                if (icon === Icon8) sizeClass = "w-14 md:w-26";

                return (
                  <img
                    key={`${repeatIndex}-${index}`}
                    src={icon}
                    alt={`Logo ${index + 1}`}
                    className={`object-contain filter brightness-0 invert ${sizeClass}`}
                  />
                );
              }
            )
          )}
        </div>
      </div>

      {/* Visual cue to indicate scrolling */}
      <div className="absolute bottom-6 flex flex-col items-center animate-bounce">
        <span className="text-white text-sm">Scroll Down</span>
        <svg
          className="w-6 h-6 text-white mt-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
};

export default HomeHero;
