import React, { useState, useEffect } from "react";
import { FaPlay, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import BannerImage from "../../Images/eventimages/mmock.webp";

const platforms = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/show/68Ii6MIniyA9NaOR4w975c",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  },
  {
    name: "Apple Podcasts",
    url: "https://podcasts.apple.com/us/podcast/kick-the-narrative/id1796561728",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Podcasts_%28iOS%29.svg/640px-Podcasts_%28iOS%29.svg.png",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@kickthenarrative",
    logo: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
  },
];

const episodes = [
 {
  title: "\"I Am My Own Government\" Marcus Alufa: Healing, and Building La Vida Local",
  guest: "Marcus Alufa",
  date: "27 Jul, 2025",
  image: "https://img.youtube.com/vi/Pegy-xj9Vzs/hqdefault.jpg",
  link: "https://www.youtube.com/watch?v=Pegy-xj9Vzs"
}
,
    {
    title: "Ya Strata, Positioning, ‘333’ Vibes & Amapiano",
    guest: "Sssoundgawd",
    date: "15 June, 2025",
    image: "https://img.youtube.com/vi/nsVYbF8ug_s/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=nsVYbF8ug_s",
  },
  {
    title: "Wedding Photography, Mentorship, Scaling a Creative Business in Nigeria",
    guest: "Caleb",
    date: "12 May, 2025",
    image: "https://img.youtube.com/vi/2eZsNJ0srME/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=2eZsNJ0srME",
  },
  {
    title: "GaeaLumi Global Fashion, Living Alone, Ethics, Nigerian Culture",
    guest: "Keme",
    date: "2 Mar, 2025",
    image: "https://img.youtube.com/vi/GFvrxvl_MF0/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=GFvrxvl_MF0",
  },
  {
    title: "Angry Yute VS Lazy Youth, Patient Buildup, Imagination, Finding Purpose",
    guest: "Jeph",
    date: "7 Feb, 2025 ",
    image: "https://img.youtube.com/vi/b8bugocbipU/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=b8bugocbipU",
  },
  {
    title: "Podcasting Nearly 1 Decade, Monetizing, Career Choices",
    guest: "Fikemi Aderoju",
    date: "24 Jan 2025",
    image: "https://img.youtube.com/vi/m4DCV0GbmrI/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=m4DCV0GbmrI&t=1s",
  },
  {
    title: "Are you listening, Lyrics, Process, Signing, Growth",
    guest: "Taves",
    date: "10 Jan 2025",
    image: "https://img.youtube.com/vi/dG7cWKES6Sk/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=dG7cWKES6Sk",
  },
{
  title: "500 Jobs a Week, 3 Years After Graduation",
  guest: "Stunnar",
  date: "5 Dec, 2024",
  image: "https://img.youtube.com/vi/u1-roJ9A3iQ/hqdefault.jpg",
  link: "https://www.youtube.com/watch?v=u1-roJ9A3iQ",
}

];

const KtnMediaShowcase = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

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
    <>
      {/* In-House Media Section */}
   <section className="relative bg-black text-white overflow-hidden">
  {/* Background Image + Overlay */}
  <div className="absolute inset-0">
    <img
      src="/path-to-your-background.jpg"
      alt="Background"
      className="w-full h-full object-cover opacity-20"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/90" />
  </div>

  {/* Main Content */}
<div className="relative z-10 max-w-[1920px] mx-auto px-4 sm:px-6 py-16 sm:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
    {/* Left Image */}
    <div className="w-full lg:w-1/2 flex justify-center items-center">
  <img
    src={BannerImage}
    alt="Kick The Narrative Cover"
    className="w-full max-w-none h-[30vh] xl:h-[60vh] object-cover lg:object-cover"
  />
</div>


    {/* Right Content */}
    <div className="w-full lg:w-1/2 text-center lg:text-left">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
        Kick The Narrative
      </h2>

      <p className="text-base sm:text-lg xl:text-xl text-gray-300 max-w-md mx-auto lg:mx-0 mb-6">
Sharing stories that inspire what's next for builders of tomorrow      </p>

      {/* <p className="text-base sm:text-lg text-gray-300 max-w-md mx-auto lg:mx-0 mb-6">
Kick & Co doesn’t just talk executive marketing and brand building — KTN is the proof we live it  </p> */}

      {/* Host Info */}
      {/* <div className="flex flex-col items-center lg:items-start mb-10">
        <img
          src={Img3}
          alt="Host"
          className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full border-2 border-white shadow-lg"
        />
        <div className="text-gray-400 text-sm sm:text-md mt-2">Host</div>
      </div> */}

      {/* Subheading & Description */}
      <div className="mb-8">
        {/* <h3 className="text-xl sm:text-xl lg:text-2xl font-semibold text-red-600 mb-2">
          Our In-House Media Machine
        </h3> */}
        {/* <p className="text-gray-400 text-md sm:text-base max-w-lg mx-auto lg:mx-0">
Kick & Co doesn’t just talk executive marketing and brand building — KTN is the proof we live it.        </p> */}
      </div>

      {/* Features List with Timeline */}
      {/* <div className="relative mb-10 px-2">
        <div className="absolute top-6 bottom-6 left-9 w-px bg-gray-600 z-0 hidden sm:block" />
        <div className="space-y-10 relative z-10">
          {[
            {
              title: "Experiment",
              text: "KTN is where we test strategies and frameworks in the real world.",
            },
            {
              title: "Refine",
              text: "We share what we learn—what works, what doesn’t, and why.",
            },
            {
              title: "Scale",
              text: "We package insights and execution assets to help you move faster, smarter, and with greater impact.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 sm:gap-6"
              data-aos="fade-up"
              data-aos-delay={`${index * 200}`}
              data-aos-duration="1000"
            >
              <div className="relative z-10  hidden sm:block">
                <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full border-2 border-red-600 text-red-600 flex items-center justify-center font-bold text-lg bg-black">
            {index + 1}
          </div>
              </div>
              <div>
                <h3 className="text-lg text-start sm:text-xl font-semibold mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-start text-md sm:text-base leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      {/* CTA Text */}
      <p className="text-red-600 font-semibold text-sm sm:text-base lg:text-xl pt-0 mb-4">
        Watch on YouTube, listen anywhere.{" "}
        <a
          href="https://www.youtube.com/@kickthenarrative"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white transition"
        >
          Explore all episodes
        </a>
      </p>

      {/* Platform Links */}
      <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 hover:bg-white/20 px-4 sm:px-6 py-2 sm:py-3 rounded-full flex items-center gap-2 sm:gap-3 transition"
          >
            <img
              src={platform.logo}
              alt={platform.name}
              className="h-5 w-5 sm:h-6 sm:w-6 object-contain"
            />
            <span className="text-sm sm:text-base text-white font-medium">
              {platform.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  </div>
</section>





      {/* Podcast Section */}
       <section className="bg-black text-white py-16 px-4">
      <div className="max-w-[1440px] mx-auto">
        <h3
          className="text-xl md:text-3xl lg:text-5xl font-semibold mb-2 lg:mb-6 text-center whitespace-nowrap"
          data-aos="fade-up"
        >
          KTN Podcast ( Full Podcast Episodes )
        </h3>
        <p
          className="text-sm md:text-lg lg:text-xl mb-8 lg:mb-16 text-center"
          data-aos="fade-up"
        >
          Kalu hosts conversations with tomorrow’s builders
        </p>

        {/* Cards and Nav Buttons Layout */}
    <div className="flex flex-col items-center gap-6">
  {/* Cards Grid */}
  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
    {visibleEpisodes.map((ep, index) => (
      <div
        key={index}
        className="relative rounded-2xl overflow-hidden group transform hover:scale-[1.03] transition duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.6)] bg-black"
        data-aos="zoom-in-up"
        data-aos-delay={index * 100}
      >
        <div className="relative h-52">
          <img
            src={ep.image}
            alt={ep.title}
            className="w-full h-full object-cover brightness-[0.75] group-hover:brightness-[0.6] transition duration-300"
          />
          <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md text-xs text-white px-3 py-1 rounded-full border border-white/20 uppercase tracking-widest">
            {ep.date}
          </div>
          <a
            href={ep.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 bg-[#FF4C4C] text-black p-3 rounded-full hover:scale-105 transition duration-300 shadow-lg"
          >
            <FaPlay className="text-sm" />
          </a>
        </div>

        <div className="pt-3 flex flex-col gap-2 text-white">
          <h4 className="text-sm lg:text-lg font-bold leading-snug group-hover:text-[#FF4C4C] transition duration-300">
            {ep.title}
          </h4>
          <p className="text-sm text-gray-400 italic">Guest: {ep.guest}</p>
          <a
            href={ep.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-[#FF4C4C] hover:text-red-400 underline underline-offset-4 transition pb-3"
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
    className="min-w-[56px] min-h-[56px] w-14 h-14 rounded-full bg-[#FF4C4C] hover:bg-red-600 transition disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
  >
    <FaArrowLeft className="text-white text-xl" />
  </button>

  <button
    onClick={handleNext}
    disabled={startIndex + visibleCount >= episodes.length}
    className="min-w-[56px] min-h-[56px] w-14 h-14 rounded-full bg-[#FF4C4C] hover:bg-red-600 transition disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
  >
    <FaArrowRight className="text-white text-xl" />
  </button>
</div>

</div>


      </div>
    </section>
    </>
  );
};

export default KtnMediaShowcase;
