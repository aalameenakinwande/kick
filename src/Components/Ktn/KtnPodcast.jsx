import React, { useState, useEffect } from "react";
import { FaPlay, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
const episodes = [
  {
    title: "What Grooming Means Today For a Modern Professional",
    guest: "Armstrong",
    date: "13 Dec 2025",
    image: "https://img.youtube.com/vi/GwQ7IJxUjmI/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=GwQ7IJxUjmI",
  },

  {
    title: "We Know Unemployment Doesn’t Exist, But Then…",
    guest: "Somto",
    date: "19 Nov 2025",
    image: "https://img.youtube.com/vi/gJz41fdYD7A/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=gJz41fdYD7A",
  },

  {
    title: "Why Adulthood is Your Business as a Man",
    guest: "Giovanni and Divine",
    date: "9 Nov 2025",
    image:
      "https://res.cloudinary.com/deofmlywm/image/upload/v1762947516/sJ-ep_qLcs4-SD_rq9zyn.jpg",
    link: "https://www.youtube.com/watch?v=sJ-ep_qLcs4",
  },
  {
    title: "How to Keep Showing Up Qualified",
    guest: "Buneta ",
    date: "20 Oct 2025",
    image: "https://img.youtube.com/vi/ldBOsdku_qY/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=ldBOsdku_qY",
  },
  {
    title: "Opportunities For Creators Are Now Surplus",
    guest: "Kenechukwu",
    date: "20 Sept 2025",
    image: "https://img.youtube.com/vi/viZn8-s5RfM/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=viZn8-s5RfM",
  },
  {
    title: "How we’re Deejaying Together as Law Students",
    guest: "Jessica and Stephanie (Bunny & Stephora)",
    date: "30 Aug, 2025",
    image: "https://img.youtube.com/vi/NuLVh0pce-w/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=NuLVh0pce-w",
  },
  {
    title: "Finding Success is hard until you build systems",
    guest: "Marcus",
    date: "27 Jul, 2025",
    image: "https://img.youtube.com/vi/Pegy-xj9Vzs/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=Pegy-xj9Vzs",
  },
  {
    title: "Why Some People Perform Better than Others",
    guest: "Sssoundgawd",
    date: "15 June, 2025",
    image: "https://img.youtube.com/vi/nsVYbF8ug_s/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=nsVYbF8ug_s",
  },
  {
    title: "How to make marriage and Business work for Long",
    guest: "Caleb",
    date: "12 May, 2025",
    image: "https://img.youtube.com/vi/2eZsNJ0srME/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=2eZsNJ0srME",
  },
  {
    title: "Self-Funding Her Global Fashion Brand From Nigeria",
    guest: "Keme",
    date: "2 Mar, 2025",
    image: "https://img.youtube.com/vi/GFvrxvl_MF0/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=GFvrxvl_MF0",
  },
  {
    title: "What if Youths Start Creating Legacy",
    guest: "Jeph",
    date: "7 Feb, 2025 ",
    image: "https://img.youtube.com/vi/b8bugocbipU/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=b8bugocbipU",
  },
  {
    title: "How To Consistently Do What You Love",
    guest: "Fikemi",
    date: "24 Jan 2025",
    image: "https://img.youtube.com/vi/m4DCV0GbmrI/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=m4DCV0GbmrI&t=1s",
  },
  {
    title: "Now Your Efforts Can Pay Off Randomly",
    guest: "Taves",
    date: "10 Jan 2025",
    image: "https://img.youtube.com/vi/dG7cWKES6Sk/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=dG7cWKES6Sk",
  },
  {
    title: "What To Do? As a Graduate After School",
    guest: "Stunnar",
    date: "5 Dec, 2024",
    image: "https://img.youtube.com/vi/u1-roJ9A3iQ/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=u1-roJ9A3iQ",
  },
];

const KtnPodcast = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 6;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - visibleCount, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min(prev + visibleCount, episodes.length - visibleCount)
    );
  };

  const visibleEpisodes = episodes.slice(startIndex, startIndex + visibleCount);

  return (
    <section className=" bg-black text-white py-10 lg:py-16 px-4">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold mb-2 lg:mb-4 text-white text-center">
          <span className="text-red-600">Podcast</span>
        </h2>

        <p
          className="text-gray-300 max-w-5xl mx-auto text-sm md:text-lg leading-relaxed text-center mb-10 xl:mb-16"
          data-aos="fade-up"
        >
          Unscripted Conversations with Interesting People
        </p>

        {/* Cards and Nav Buttons Layout */}
        <div className="flex flex-col items-center gap-6">
          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {visibleEpisodes.map((ep, index) => (
              <div
                key={index}
                className="relative rounded-2xl overflow-hidden group transform hover:scale-[1.05] transition duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.6)] bg-black"
                data-aos="zoom-in-up"
                data-aos-delay={index * 100}
              >
                {/* Bigger Image */}
                <div className="relative h-64 lg:h-72">
                  <img
                    src={ep.image}
                    alt={ep.title}
                    loading="lazy"
                    className="w-full h-full object-cover brightness-[0.8] group-hover:brightness-[0.6] transition duration-300"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md text-xs sm:text-sm text-white px-3 py-1 rounded-full border border-white/20 uppercase tracking-widest">
                    {ep.date}
                  </div>
                  <a
                    href={ep.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 right-3 bg-[#FF4C4C] text-black p-3 rounded-full hover:scale-110 transition duration-300 shadow-lg"
                  >
                    <FaPlay className="text-base sm:text-lg" />
                  </a>
                </div>

                {/* Bigger Text */}
                <div className="pt-4 px-3 flex flex-col gap-2 text-white">
                  <h4 className="text-sm sm:text-lg lg:text-xl font-bold leading-snug group-hover:text-[#FF4C4C] transition duration-300">
                    {ep.title}
                  </h4>
                  <a
                    href={ep.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lg:mt-3 inline-block text-xs sm:text-base text-[#FF4C4C] hover:text-red-400 underline underline-offset-4 transition pb-4"
                  >
                    Watch Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {/* Navigation Buttons */}
          <div className="flex justify-center lg:justify-end mt-6 w-full gap-4">
            <button
              onClick={handlePrev}
              disabled={startIndex === 0}
              className="w-10 h-10 lg:w-14 lg:h-14 rounded-full bg-[#FF4C4C] hover:bg-red-600 transition disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <FaArrowLeft className="text-white text-xl" />
            </button>

            <button
              onClick={handleNext}
              disabled={startIndex + visibleCount >= episodes.length}
              className="w-10 h-10 lg:w-14 lg:h-14 rounded-full bg-[#FF4C4C] hover:bg-red-600 transition disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <FaArrowRight className="text-white text-xl" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KtnPodcast;
