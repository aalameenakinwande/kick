// import React, { useEffect } from "react";
// import { FaPlay } from "react-icons/fa";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import BannerImage from "../../Images/ktnLogo/pluslogo.jpg";

// const platforms = [
//   {
//     name: "Spotify",
//     url: "https://open.spotify.com/show/68Ii6MIniyA9NaOR4w975c",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
//   },
//   {
//     name: "Apple Podcasts",
//     url: "https://podcasts.apple.com/us/podcast/kick-the-narrative/id1796561728",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Podcasts_%28iOS%29.svg/640px-Podcasts_%28iOS%29.svg.png",
//   },
//   {
//     name: "YouTube",
//     url: "https://www.youtube.com/@kickthenarrative",
//     logo: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
//   },
// ];

// const episodes = [
//   {
//     title: "Ya Strata, Positioning, ‘333’ Vibes & Amapiano",
//     guest: "Sssoundgawd",
//     date: "15 June, 2025",
//     image: "https://img.youtube.com/vi/nsVYbF8ug_s/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=nsVYbF8ug_s",
//   },
//   {
//     title: "Wedding Photography, Mentorship, Scaling a Creative Business in Nigeria",
//     guest: "Caleb",
//     date: "12 May, 2025",
//     image: "https://img.youtube.com/vi/2eZsNJ0srME/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=2eZsNJ0srME",
//   },
//   {
//     title: "GaeaLumi Global Fashion, Living Alone, Ethics, Nigerian Culture",
//     guest: "Keme",
//     date: "2 Mar, 2025",
//     image: "https://img.youtube.com/vi/GFvrxvl_MF0/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=GFvrxvl_MF0",
//   },
//   {
//     title: "Angry Yute VS Lazy Youth, Patient Buildup, Imagination, Finding Purpose",
//     guest: "Jeph",
//     date: "7 Feb, 2025 ",
//     image: "https://img.youtube.com/vi/b8bugocbipU/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=b8bugocbipU",
//   },
// ];

// const KtnPodcast = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000 });
//   }, []);

//   return (
//     <section className="bg-black text-white py-16 px-4">
//       {/* Intro Section */}
//       <div
//         className="max-w-[1440px] mx-auto mb-16 lg:mb-36 flex flex-col lg:flex-row items-center gap-12"
//         data-aos="fade-up"
//       >
//         <div className="w-full lg:w-1/2">
//           <img
//             src={BannerImage}
//             alt="Podcast Host"
//             className="rounded-xl w-full max-w-sm lg:max-w-lg mx-auto shadow-lg"
//           />
//         </div>

//         <div className="w-full lg:w-1/2 text-center lg:text-left">
//           <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4">
//             Kick The Narrative
//           </h2>
//           <p className="text-lg lg:text-xl mb-6 leading-relaxed text-gray-300">
//             Sharing stories that inspire what’s next.
//           </p>

//           <div className="flex flex-col items-center lg:items-start gap-6">
//             <div className="flex flex-wrap justify-center lg:justify-start gap-16">
//               {platforms.map((platform) => (
//                 <a
//                   key={platform.name}
//                   href={platform.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="opacity-80 hover:opacity-100 transition-opacity duration-300"
//                 >
//                   <img
//                     src={platform.logo}
//                     alt={platform.name}
//                     className="h-8 md:h-12 xl:h-16 object-contain grayscale hover:grayscale-0 transition duration-300"
//                   />
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Recent Episodes */}
//       <div className="max-w-[1440px] mx-auto">
//         <h3
//           className="text-2xl md:text-3xl lg:text-5xl font-semibold mb-8 lg:mb-16 text-center"
//           data-aos="fade-up"
//         >
//           Recent Episodes
//         </h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {episodes.map((ep, index) => (
//             <div
//               key={index}
//               className="relative rounded-2xl overflow-hidden group transform hover:scale-[1.03] transition duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.6)] bg-black"
//               data-aos="zoom-in-up"
//               data-aos-delay={index * 100}
//             >
//               {/* Thumbnail */}
//               <div className="relative h-52">
//                 <img
//                   src={ep.image}
//                   alt={ep.title}
//                   className="w-full h-full object-cover brightness-[0.75] group-hover:brightness-[0.6] transition duration-300"
//                 />
//                 <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md text-xs text-white px-3 py-1 rounded-full border border-white/20 uppercase tracking-widest">
//                   {ep.date}
//                 </div>
//                 <a
//                   href={ep.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="absolute bottom-3 right-3 bg-[#FF4C4C] text-black p-3 rounded-full hover:scale-105 transition duration-300 shadow-lg"
//                 >
//                   <FaPlay className="text-sm" />
//                 </a>
//               </div>

//               {/* Info */}
//               <div className="pt-3 flex flex-col gap-2 text-white">
//                 <h4 className="text-lg font-bold leading-snug group-hover:text-[#FF4C4C] transition duration-300">
//                   {ep.title}
//                 </h4>
//                 <p className="text-sm text-gray-400 italic">Guest: {ep.guest}</p>
//                 <a
//                   href={ep.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="mt-2 inline-block text-sm text-[#FF4C4C] hover:text-red-400 underline underline-offset-4 transition pb-3"
//                 >
//                   Watch Now
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default KtnPodcast;

// import React from 'react'

// const KPod = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default KPod


// import React, { useEffect } from "react";
// import { FaPlay } from "react-icons/fa";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import BannerImage from "../../Images/ktnLogo/pluslogo.jpg";

// import KickImage from "../../Images/Kalu/3.jpg";



// const platforms = [
//   {
//     name: "Spotify",
//     url: "https://open.spotify.com/show/68Ii6MIniyA9NaOR4w975c",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
//   },
//   {
//     name: "Apple Podcasts",
//     url: "https://podcasts.apple.com/us/podcast/kick-the-narrative/id1796561728",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Podcasts_%28iOS%29.svg/640px-Podcasts_%28iOS%29.svg.png",
//   },
//   {
//     name: "YouTube",
//     url: "https://www.youtube.com/@kickthenarrative",
//     logo: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
//   },
// ];

// const episodes = [
//   {
//     title: "Ya Strata, Positioning, ‘333’ Vibes & Amapiano",
//     guest: "Sssoundgawd",
//     date: "15 June, 2025",
//     image: "https://img.youtube.com/vi/nsVYbF8ug_s/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=nsVYbF8ug_s",
//   },
//   {
//     title: "Wedding Photography, Mentorship, Scaling a Creative Business in Nigeria",
//     guest: "Caleb",
//     date: "12 May, 2025",
//     image: "https://img.youtube.com/vi/2eZsNJ0srME/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=2eZsNJ0srME",
//   },
//   {
//     title: "GaeaLumi Global Fashion, Living Alone, Ethics, Nigerian Culture",
//     guest: "Keme",
//     date: "2 Mar, 2025",
//     image: "https://img.youtube.com/vi/GFvrxvl_MF0/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=GFvrxvl_MF0",
//   },
//   {
//     title: "Angry Yute VS Lazy Youth, Patient Buildup, Imagination, Finding Purpose",
//     guest: "Jeph",
//     date: "7 Feb, 2025 ",
//     image: "https://img.youtube.com/vi/b8bugocbipU/hqdefault.jpg",
//     link: "https://www.youtube.com/watch?v=b8bugocbipU",
//   },
// ];

// const KtnMediaShowcase = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   return (
//     <>
//       {/* In-House Media Section */}
//       <section className="relative bg-black text-white">
//   {/* Background image (optional) */}
//   <div className="absolute inset-0">
//     <img
//       src="/path-to-your-background.jpg"
//       alt="KTN background"
//       className="w-full h-full object-cover opacity-20"
//     />
//     <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90" />
//   </div>

//   <div className="relative z-10 max-w-[1440px] mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
//     {/* Left: Show image */}
//     <div className="w-full lg:w-1/2 flex justify-center">
//       <img
//         src={BannerImage}
//         alt="Kick The Narrative Cover"
//         className="rounded-xl shadow-2xl max-w-xs sm:max-w-sm"
//       />
//     </div>

//     {/* Right: Text content */}
//     <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
//       <h2 className="text-4xl lg:text-6xl font-bold">Kick The Narrative</h2>

//       {/* Optional host avatars */}
//       <div className="flex justify-center lg:justify-start gap-6">
//         {[
//           { name: "Host 1", role: "Host", image: KickImage },
//         ].map((host, i) => (
//           <div key={i} className="flex flex-col items-center text-sm">
//             <img
//               src={host.image}
//               alt={host.name}
//               className="w-16 h-16 lg:w-44 lg:h-44 rounded-full border-2 border-white shadow-lg"
//             />
//             <div className="mt-2 font-semibold">{host.name}</div>
//             <div className="text-gray-400 text-xs">{host.role}</div>
//           </div>
//         ))}
//       </div>

//       {/* Description */}
//       <p className="text-lg text-gray-300 leading-relaxed">
//         Join us as we explore ideas, test marketing strategies, and build in public.
//         What works, what doesn’t — and why. We do the work and share it with you.
//       </p>

//       <p className="text-green-400 font-semibold">
//         Watch on YouTube, listen anywhere.{' '}
//         <a
//           href="#"
//           className="underline hover:text-white transition"
//         >
//           Explore all episodes
//         </a>
//       </p>

//       {/* Platform badges */}
//       <div className="flex flex-wrap justify-center lg:justify-start gap-4">
//         {platforms.map((platform) => (
//           <a
//             key={platform.name}
//             href={platform.url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full flex items-center gap-2 transition"
//           >
//             <img
//               src={platform.logo}
//               alt={platform.name}
//               className="h-5 w-5 object-contain"
//             />
//             <span className="text-sm text-white">{platform.name}</span>
//           </a>
//         ))}
//       </div>

//       {/* Social icons */}
//       <div className="flex justify-center lg:justify-start gap-4 mt-4">
//         {[
//           { icon: "/icons/instagram.svg", url: "#" },
//           { icon: "/icons/youtube.svg", url: "#" },
//           { icon: "/icons/twitter.svg", url: "#" },
//         ].map((social, i) => (
//           <a key={i} href={social.url} target="_blank" rel="noopener noreferrer">
//             <img
//               src={social.icon}
//               alt="social"
//               className="h-6 w-6 opacity-70 hover:opacity-100 transition"
//             />
//           </a>
//         ))}
//       </div>
//     </div>
//   </div>
// </section>


//       {/* Podcast Section */}
//       <section className="bg-black text-white py-16 px-4">
      

//         {/* Episodes Grid */}
//         <div className="max-w-[1440px] mx-auto">
//           <h3
//             className="text-2xl md:text-3xl lg:text-5xl font-semibold mb-8 lg:mb-16 text-center"
//             data-aos="fade-up"
//           >
//             Recent Episodes
//           </h3>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {episodes.map((ep, index) => (
//               <div
//                 key={index}
//                 className="relative rounded-2xl overflow-hidden group transform hover:scale-[1.03] transition duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.6)] bg-black"
//                 data-aos="zoom-in-up"
//                 data-aos-delay={index * 100}
//               >
//                 <div className="relative h-52">
//                   <img
//                     src={ep.image}
//                     alt={ep.title}
//                     className="w-full h-full object-cover brightness-[0.75] group-hover:brightness-[0.6] transition duration-300"
//                   />
//                   <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md text-xs text-white px-3 py-1 rounded-full border border-white/20 uppercase tracking-widest">
//                     {ep.date}
//                   </div>
//                   <a
//                     href={ep.link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="absolute bottom-3 right-3 bg-[#FF4C4C] text-black p-3 rounded-full hover:scale-105 transition duration-300 shadow-lg"
//                   >
//                     <FaPlay className="text-sm" />
//                   </a>
//                 </div>

//                 <div className="pt-3 flex flex-col gap-2 text-white">
//                   <h4 className="text-lg font-bold leading-snug group-hover:text-[#FF4C4C] transition duration-300">
//                     {ep.title}
//                   </h4>
//                   <p className="text-sm text-gray-400 italic">Guest: {ep.guest}</p>
//                   <a
//                     href={ep.link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-2 inline-block text-sm text-[#FF4C4C] hover:text-red-400 underline underline-offset-4 transition pb-3"
//                   >
//                     Watch Now
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default KtnMediaShowcase;

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay } from "react-icons/fa";

const episodes = [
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
  },
];

const KPod = () => {
  const [startIndex, setStartIndex] = useState(0);

  const getEpisode = (index) => {
    const i = (index + episodes.length) % episodes.length;
    return episodes[i];
  };

  const next = () => {
    setStartIndex((prev) => (prev + 1) % episodes.length);
  };

  const prev = () => {
    setStartIndex((prev) => (prev - 1 + episodes.length) % episodes.length);
  };

  const renderCards = () => {
    return episodes.map((_, i) => {
      const angle = (360 / episodes.length) * i;
      const episode = getEpisode(i);
      return (
        <motion.div
          key={i}
          className="absolute w-[250px] h-[300px] md:w-[300px] md:h-[350px] lg:w-[360px] lg:h-[400px] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(255,0,0,0.3)] transition-all duration-500"
          style={{
            transform: `rotateY(${angle}deg) translateZ(450px)`,
          }}
        >
          <div className="relative w-full h-full rounded-2xl overflow-hidden group transform hover:scale-[1.03] transition duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.6)] bg-black flex flex-col">
            <div className="relative h-40 md:h-44 lg:h-48">
              <img
                src={episode.image}
                alt={episode.title}
                className="w-full h-full object-cover brightness-[0.75] group-hover:brightness-[0.6] transition duration-300"
              />
              <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md text-xs text-white px-3 py-1 rounded-full border border-white/20 uppercase tracking-widest">
                {episode.date}
              </div>
              <a
                href={episode.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 bg-[#FF4C4C] text-black p-3 rounded-full hover:scale-105 transition duration-300 shadow-lg"
              >
                <FaPlay className="text-sm" />
              </a>
            </div>

            <div className="pt-3 px-4 flex flex-col gap-2 text-white flex-grow">
              <h4 className="text-sm md:text-base lg:text-lg font-bold leading-snug group-hover:text-[#FF4C4C] transition duration-300">
                {episode.title}
              </h4>
              <p className="text-xs md:text-sm text-gray-400 italic">
                Guest: {episode.guest}
              </p>
              <a
                href={episode.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs md:text-sm text-[#FF4C4C] hover:text-red-400 underline underline-offset-4 transition pb-3"
              >
                Watch Now
              </a>
            </div>
          </div>
        </motion.div>
      );
    });
  };

  const rotationY = -(360 / episodes.length) * startIndex;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-black text-white px-2">
      <div className="flex items-center gap-4 mb-8 z-10">
        <button
          onClick={prev}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
        >
          ← Prev
        </button>
        <button
          onClick={next}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
        >
          Next →
        </button>
      </div>

      <div
        className="w-full h-[400px] md:h-[450px] lg:h-[500px] flex justify-center items-center relative overflow-hidden"
        style={{ perspective: "1600px" }}
      >
        <div
          className="relative w-[90vw] max-w-[850px] h-full flex justify-center items-center mx-auto"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotationY}deg)`,
          }}
        >
          <AnimatePresence mode="wait">{renderCards()}</AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default KPod;
