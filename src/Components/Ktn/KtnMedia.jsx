import React from "react";
import { FaSpotify, FaApple, FaYoutube } from "react-icons/fa";
import BannerImage from "../../Images/eventimages/KTN_MOCK_UP_optimized.webp";

const KtnMedia = () => {
  return (
    <section className=" bg-black text-white py-10 mt-[-20px] lg:mt-0 lg:py-1 px-6 md:px-20 overflow-hidden">
      <div className="w-full mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left side - Image */}
        <div className="w-full lg:w-2/3 flex justify-center items-center">
          <img
            src={BannerImage}
            alt="Kick The Narrative"
            loading="lazy"
            className="w-full max-w-none h-[33vh] xl:h-[70vh] object-cover lg:object-cover"
          />
        </div>

        {/* Right side - Text */}
        <div className="flex-1 lg:w-1/3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-extrabold leading-tight mb-4">
            Kick The <span className="text-red-600"> Narrative</span>
          </h2>
          <p className="text-sm xl:text-xl text-gray-300 max-w-md mx-auto lg:mx-0 mb-6 xl:whitespace-nowrap">
Stories Powering Enterprise          </p>
          <p className="text-red-600 font-semibold text-sm sm:text-base lg:text-xl pt-0 mb-4">
            Watch on YouTube, listen anywhere.{" "}
            <a
              href="https://www.youtube.com/@kickthenarrative"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block underline underline-offset-4 hover:text-red-400"
            >
              Full Access{" "}
            </a>
          </p>

          {/* Buttons */}
          <div className="hidden lg:flex flex-wrap gap-4">
            <a
              href="https://open.spotify.com/show/68Ii6MIniyA9NaOR4w975c"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-5 py-3 rounded-full text-white font-semibold"
            >
              <FaSpotify size={20} color="#1DB954" /> {/* Spotify green */}
              Spotify
            </a>

            <a
              href="https://podcasts.apple.com/us/podcast/kick-the-narrative/id1796561728"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-5 py-3 rounded-full text-white font-semibold"
            >
              <FaApple size={20} color="#A970FF" /> {/* Apple purple */}
              Apple Podcasts
            </a>

            <a
              href="https://www.youtube.com/@kickthenarrative"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-5 py-3 rounded-full text-white font-semibold"
            >
              <FaYoutube size={20} color="#FF0000" /> {/* YouTube red */}
              YouTube
            </a>
          </div>

          {/* Mobile version */}
          <div className="flex w-full gap-2 lg:hidden">
            <a
              href="https://open.spotify.com/show/68Ii6MIniyA9NaOR4w975c"
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/3 flex items-center justify-center gap-1 bg-white/10 hover:bg-white/20 transition px-3 py-2 rounded-full text-white font-semibold text-sm"
            >
              <FaSpotify size={18} color="#1DB954" />
              Spotify
            </a>

            <a
              href="https://podcasts.apple.com/us/podcast/kick-the-narrative/id1796561728"
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/3 flex items-center justify-center gap-1 bg-white/10 hover:bg-white/20 transition px-3 py-2 rounded-full text-white font-semibold text-sm"
            >
              <FaApple size={18} color="#A970FF" />
              Apple
            </a>

            <a
              href="https://www.youtube.com/@kickthenarrative"
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/3 flex items-center justify-center gap-1 bg-white/10 hover:bg-white/20 transition px-3 py-2 rounded-full text-white font-semibold text-sm"
            >
              <FaYoutube size={18} color="#FF0000" />
              YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KtnMedia;
