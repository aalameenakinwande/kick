import React from "react";
import { FaApple, FaYoutube } from "react-icons/fa";
import BannerImage from "../../Images/eventimages/KTN_MOCK_UP_optimized.webp";
import ktnLogoWhite from "../../Images/ktnLogo/Ameen.png";

const KtnMedia = () => {
  return (
    <section className="bg-black text-white py-10 mt-[-20px] lg:mt-0 lg:py-1 px-6 md:px-20 overflow-hidden">
      
      <div className="w-full mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* Right side - Text */}
        <div className="order-1 md:order-2 w-full lg:w-1/2 flex flex-col items-center">
          
          {/* Logo */}
          <img
            src={ktnLogoWhite}
            alt="Kick The Narrative"
            className="mb-4 w-44 sm:w-56 md:w-64 xl:w-80 mx-auto"
          />

          {/* Title */}
          <p className="text-md xl:text-xl text-red-600 font-semibold max-w-md mb-4 text-center">
            Stories powering African Enterprise
          </p>

          {/* Platforms */}
          <div className="flex items-center gap-6 justify-center mb-6 lg:mt-20">
            
            <a
              href="https://www.youtube.com/@kickthenarrative"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition text-sm lg:text-lg px-5 py-3 rounded-full font-semibold"
            >
              <FaYoutube size={20} color="#FF0000" />
              YouTube
            </a>

            <a
              href="https://podcasts.apple.com/us/podcast/kick-the-narrative-podcast/id1796561728"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition text-sm lg:text-lg px-5 py-3 rounded-full font-semibold"
            >
              <FaApple size={18} color="#A855F7" />
              Apple Podcasts
            </a>

          </div>
        </div>

        {/* Left side - Image */}
        <div className="order-2 md:order-1 w-full lg:w-1/2 flex justify-center items-center">
          <img
            src={BannerImage}
            alt="Kick The Narrative"
            loading="lazy"
            className="w-full max-w-none h-[33vh] xl:h-[70vh] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default KtnMedia;