import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import ktnLogoWhite from "../../Images/ktnLogo/ktnplus_yt.png";

const features = [
  { label: "", title: "Afropreneurship", target: "afropreneurship" },
  { label: "", title: "Podcast", target: "podcast" },
  // { label: "", title: "Originals", target: "originals" },
];

export default function KtnPlusOne() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <section className="relative w-full h-[750px] lg:h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="https://res.cloudinary.com/deofmlywm/video/upload/v1752784724/combined_pxzatp.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* 🔹 Back to Home Button */}
      {/* <div className="absolute top-6 left-6 z-30">
        <Link
          to="/"
          className="bg-red-600 text-black font-semibold text-xs lg:text-md px-5 py-2 rounded-lg shadow-md hover:bg-red-400 transition duration-300"
        >
          ← Back to Home
        </Link>
      </div> */}

      {/* ===== Desktop Layout ===== */}
      <div className="hidden lg:block relative z-20 w-full max-w-8xl px-12">
        {/* Logo centered absolutely */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
        <img
  src={ktnLogoWhite}
  alt="KTN Logo"
  className="w-[600px] h-[600px]" // bigger custom size
  data-aos="zoom-in"
  data-aos-delay="200"
/>

        </div>

        {/* Cards on the left */}
        <div
          className="mt-12 flex flex-col items-start gap-10 w-full max-w-sm"
          data-aos="fade-up"
        >
          {features.map((f, i) => (
            <button
              key={f.title}
              onClick={() => {
                const el = document.getElementById(f.target);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex flex-col items-start bg-black/60 hover:bg-white/20 
                         transition-all duration-500 rounded-xl px-6 py-10 text-white w-full"
              data-aos="fade-left"
              data-aos-delay={300 + i * 150}
            >
              <span className="text-sm uppercase tracking-wide opacity-80 mb-1">
                {f.label}
              </span>
              <span className="text-2xl font-semibold">{f.title}</span>

              {/* Arrow + divider */}
              <span className="absolute right-10 top-0 bottom-0 flex items-center gap-10 text-xl transition-transform duration-500 group-hover:translate-x-2">
                <span className="self-stretch border-l border-white/30"></span>
                →
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ===== Mobile Layout ===== */}
      <div
        className="relative z-30 flex flex-col items-center w-full px-6 mt-6 lg:hidden"
        data-aos="fade-up"
      >
        {/* Logo */}
        <div className="flex justify-center w-full">
          <img
            src={ktnLogoWhite}
            alt="KTN Logo"
            className=" w-48 h-48"
            data-aos="zoom-in"
            data-aos-delay="200"
          />
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-6 w-full max-w-xs sm:max-w-sm">
          {features.map((f, i) => (
            <button
              key={f.title}
              onClick={() => {
                const el = document.getElementById(f.target);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex flex-col items-start bg-black/60 hover:bg-white/20 
                         transition-all duration-500 rounded-xl px-4 sm:px-6 py-6 text-white w-full"
              data-aos="fade-left"
              data-aos-delay={300 + i * 150}
            >
              <span className="text-xs sm:text-sm uppercase tracking-wide opacity-80 mb-1">
                {f.label}
              </span>
              <span className="text-sm md:text-xl font-semibold">{f.title}</span>

              {/* Arrow + divider */}
              <span className="absolute right-4 sm:right-10 top-0 bottom-0 flex items-center gap-6 sm:gap-10 text-lg transition-transform duration-500 group-hover:translate-x-2">
                <span className="self-stretch border-l border-white/30"></span>
                →
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="flex absolute bottom-6 sm:bottom-8 lg:bottom-10 inset-x-0 justify-center z-30 animate-bounce text-white opacity-80">
        <div className="flex flex-col items-center">
          <span className="mb-1 text-xs sm:text-sm lg:text-lg font-medium">
            Scroll Down
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 sm:h-6 sm:w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
