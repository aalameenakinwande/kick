// import React from "react";
// import Img1 from "../../Images/Kalu/1.jpg";
// import Img2 from "../../Images/Kalu/2.jpg";
// import Img3 from "../../Images/Kalu/3.jpg";
// import Img4 from "../../Images/Kalu/4.jpg";
// import { Link } from "react-router-dom";
// import "./AboutKalu.css";

// const content = [
//   {
//     image: Img3,
//     text: (
//       <>
//         <h2 className="text-3xl font-bold mb-6 text-white text-md xl:text-5xl">About Kalu Kalu</h2>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-4">
//           Kalu Kalu builds systems that speak when you don’t.
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300">
//           He's the founder of <span className="text-red-500 font-semibold">Kick & Co</span>, a modern executive communications and marketing firm helping founders, C-suites, and policy-level operators:
//         </p>
//         <ul className="list-disc list-inside text-gray-300 mt-4 text-sm lg:text-lg xl:text-xl space-y-2 pl-2">
//           <li>Clarify what they stand for</li>
//           <li>Codify it into scalable content systems</li>
//           <li>Translate it into influence, authority, and long-term positioning</li>
//         </ul>
//       </>
//     ),
//   },
//   {
//     image: Img4,
//     text: (
//       <>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-4">
//           <span className="text-white">
//             Most people chase attention; Kalu builds systems that earn it.
//           </span>
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300">
//           He also hosts <span className="font-semibold text-red-500">Kick the Narrative (KTN)</span> — Kick & Co.'s media platform documenting the builders, ideas, and underpriced truths shaping Africa and beyond.
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mt-4">
//           <span className="font-semibold text-red-500">KTN</span> is where the story flips. It’s not just a show. It’s a platform. This isn’t about content. This is about code.
//         </p>
//       </>
//     ),
//   },
//   {
//     image: Img2,
//     text: (
//       <>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-4">
//           How movements are built.<br />
//           How narratives are engineered.<br />
//           How everyday operators become world-class assets.
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300">
//           Through strategic storytelling, editorial, and film, Kalu bridges insight with visibility — turning deep work into real signal.
//         </p>
//         <p className="italic text-white mt-4 text-lg xl:text-xl lg:text-2xl">
//           “You don’t build influence by posting more. You build it by creating meaningful things, then documenting the receipts.”
//         </p>
//       </>
//     ),
//   },
//   {
//     image: Img1,
//     text: (
//       <>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-4">
//           He’s worked behind the scenes with global founders, executive teams, and nation-shaping thinkers — quietly architecting message systems that move capital, shape perception, and last.
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-4">
//           Now he’s putting the camera on <span className="text-white font-semibold">you</span>.
//           <br />
//           On builders.<br />
//           On thinkers.<br />
//           On leaders. The ones crazy enough to bet on legacy in a world addicted to noise.
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-6">
//           Watch. Read. Listen. If you're looking for hype, he’s not your guy.
//         </p>
//         <p className="text-lg xl:text-xl lg:text-2xl text-gray-300 mb-6">
//           But if you’re building something real — and want it seen, scaled, and remembered —
//         </p>
//         <Link
//           to="/contact-us"
//           className="inline-block mt-5 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm md:text-base  xl:text-xl px-8 py-3 lg:px-10 lg:py-5 text-md xl:text-xl rounded-full transition transform hover:scale-105"
//         >
//           Let’s Talk
//         </Link>
//       </>
//     ),
//   },
// ];

// const ScrollSnapKalu = () => {
//   return (
//     <>
//       {/* MOBILE VERSION (sm - md) */}
//       <div className="block md:hidden bg-black">
//         <div className="sticky top-0 z-50 bg-black py-6 px-4 text-center">
//           <h2 className="text-2xl font-bold text-white" data-aos="fade-down">
//             About the Founder of <span className="text-red-500">Kick & Co</span>
//           </h2>
//         </div>

//         {content.map((item, index) => (
//           <div
//             key={index}
//             className="snap-start w-full px-4 py-12 flex flex-col items-center justify-center gap-8"
//           >
//             <img
//               src={item.image}
//               alt={`Kalu ${index + 1}`}
//               className="w-full h-96 object-top object-cover rounded-2xl shadow-2xl"
//             />
//             <div className="text-white text-left overflow-y-auto max-h-[600px]">
//               {item.text}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* DESKTOP VERSION (md and up) */}
//       <div className="hidden md:block relative w-full h-[80vh] bg-black overflow-y-scroll scroll-smooth snap-y snap-mandatory hide-scrollbar">
//         <div className="sticky top-0 z-50 bg-black py-6 px-4 text-center">
//           <h2 className="text-4xl xl:text-5xl font-bold text-white" data-aos="fade-down">
//             About the Founder of <span className="text-red-500">Kick & Co</span>
//           </h2>
//         </div>

//         {content.map((item, index) => (
//           <div
//             key={index}
//             className="h-[80vh] flex items-center justify-center snap-start px-20"
//           >
//             <div className="grid grid-cols-2 gap-10 items-center w-full max-w-7xl mt-20">
//               <img
//                 src={item.image}
//                 alt={`Kalu ${index + 1}`}
//                 className="w-full h-[600px] object-cover object-top rounded-2xl shadow-2xl"
//               />
//               <div className="text-white text-left max-h-[600px] pr-2 overflow-y-hidden">
//                 {item.text}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default ScrollSnapKalu;


// import React, { useEffect } from "react";
// import gsap from "gsap";
// import ScrollTrigger from "gsap/ScrollTrigger";
// import sampleImage from "../../Images/Kalu/3.jpg";

// gsap.registerPlugin(ScrollTrigger);

// const ScrollWordRevealWithImage = () => {
//   useEffect(() => {
//     const words = gsap.utils.toArray(".word-span");

//     gsap.to(words, {
//       color: "#ffffff",
//       stagger: 0.05,
//       scrollTrigger: {
//         trigger: "#animated-text",
//         start: "top 90%",
//         end: "bottom top",
//         scrub: true,
//       },
//     });
//   }, []);

//   const longText = `
//     Kalu Kalu builds systems that speak when you don’t. 
//     He's the founder of Kick & Co, a modern executive communications 
//     and marketing firm helping founders, C-suites, and policy-level 
//     operators clarify what they stand for and codify it into scalable 
//     content systems. Through thoughtful strategy, sharp storytelling, 
//     and a deep understanding of influence, he creates communication 
//     architectures that not only deliver results but resonate with 
//     purpose and power. His work ensures that every message aligns 
//     with intention, identity, and impact — echoing long after the 
//     first impression.
//   `;

//   return (
//     <div className="bg-black py-20 px-6 flex justify-center items-center min-h-screen">
//       <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//         {/* TEXT SECTION */}
//         <div className="text-section">
//           <p id="animated-text" className="text-lg xl:text-xl flex flex-wrap leading-relaxed">
//             {longText.split(" ").map((word, index) => (
//               <span key={index} className="mr-2 text-gray-500 text-4xl word-span">
//                 {word}
//               </span>
//             ))}
//           </p>
//         </div>

//         {/* IMAGE SECTION */}
//         <div className="image-section flex justify-center items-center">
//           <img
//             src={sampleImage}
//             alt="Visual"
//             className="w-full max-w-md object-cover rounded-lg"
//           />
//         </div>

        
//       </div>
//     </div>
//   );
// };

// export default ScrollWordRevealWithImage;


import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Img1 from "../../Images/Kalu/1.jpg";
import Img2 from "../../Images/Kalu/2.jpg";
import Img3 from "../../Images/Kalu/3.jpg";
import Img4 from "../../Images/Kalu/4.jpg";
import { FaArrowRight } from "react-icons/fa";

// Helper function to wrap each word in a span
const animateWords = (text) =>
  text.split(" ").map((word, i) => (
    <span
      key={i}
      data-aos="fade-up"
      data-aos-delay={i * 50}
      className="inline-block mr-1"
    >
      {word}
    </span>
  ));

export default function AboutKalu() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700 });
  }, []);

  return (
    <section className="relative bg-black text-white py-24 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-72 h-72 bg-red-600 rounded-full absolute -top-20 -left-20 blur-3xl opacity-20"></div>
        <div className="w-72 h-72 bg-pink-600 rounded-full absolute bottom-0 right-0 blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        {/* Text Section */}
        <div>
          <h2 className="text-5xl font-extrabold text-white mb-8 leading-tight tracking-tight">
            {animateWords("About")}{" "}
            <span className="text-red-600">{animateWords("Kalu Kalu")}</span>
          </h2>

          <p className="text-2xl xl:text-3xl text-gray-300 italic mb-6">
            {animateWords('"Kalu Kalu builds systems that speak when you don’t."')}
          </p>

          <p className="text-lg xl:text-xl text-gray-300 mb-5">
            {animateWords("He's the founder of")} <strong>{animateWords("Kick & Co")}</strong>,
            {animateWords("a premier executive communications and marketing firm helping founders, C-suites, and policy-level operators:")}
          </p>

          <ul className="text-gray-300 text-base xl:text-xl space-y-2 mb-6 list-inside list-disc">
            {[
              "Clarify what they stand for",
              "Codify it into scalable content systems",
              "Translate it into influence, authority, and long-term positioning",
            ].map((item, idx) => (
              <li key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
                {item}
              </li>
            ))}
          </ul>

          <p className="text-lg xl:text-xl text-gray-300 mb-5">
            {animateWords("Most people chase attention; Kalu builds systems that earn it.")}
          </p>

          <div
            className="bg-gray-800 border-l-4 border-red-600 pl-6 pr-4 py-4 rounded-lg shadow-sm mb-6"
            data-aos="fade-up"
          >
            <p className="text-base xl:text-xl text-gray-300">
              {animateWords("He also hosts")} <strong>{animateWords("Kick the Narrative (KTN)")}</strong>—
              {animateWords("Kick & Co.'s media platform documenting the builders, ideas, and underpriced truths shaping Africa and beyond.")}
              <br />
              <em className="block mt-3 text-gray-400">
                {animateWords("KTN is where the story flips.")}
                <br />
                {animateWords("It’s not just a show. It’s a platform.")}
                <br />
                {animateWords("This isn’t about content. This is about code.")}
              </em>
            </p>
          </div>

          {[
            "How movements are built.",
            "How narratives are engineered.",
            "How everyday operators become world-class assets.",
            "Through strategic storytelling, editorial, and film, Kalu bridges insight with visibility—turning deep work into real signal.",
          ].map((line, i) => (
            <p className="text-base xl:text-xl text-gray-300 mb-4" key={i}>
              {animateWords(line)}
            </p>
          ))}

          <blockquote
            className="italic text-gray-400 border-l-4 border-gray-600 pl-4 mb-6"
            data-aos="fade-up"
          >
            {animateWords(
              "“You don’t build influence by posting more. You build it by creating meaningful things, then documenting the receipts.”"
            )}
          </blockquote>

          {[
            "He’s worked behind the scenes with global founders, executive teams, and nation-shaping thinkers—quietly architecting message systems that move capital, shape perception, and last.",
            "Now he’s putting the camera on you.",
            "On builders.",
            "On thinkers.",
            "On Leaders. The ones crazy enough to bet on legacy in a world addicted to noise.",
            "Watch. Read. Listen.",
            "If you're looking for hype, he’s not your guy. But if you’re building something real—and want it seen, scaled, and remembered—",
          ].map((line, i) => (
            <p className="text-base xl:text-xl text-gray-300 mb-4" key={i}>
              {animateWords(line)}
            </p>
          ))}

          <a
            href="/contact-us"
          className="inline-block text-center bg-red-600 hover:bg-red-700 text-white font-semibold text-sm md:text-base px-8 py-3 lg:px-10 lg:py-5 text-md xl:text-xl rounded-full transition transform hover:scale-105"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Let’s Talk 
          </a>
        </div>

        {/* Image Mosaic Section */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2" data-aos="zoom-in" data-aos-delay="100">
            <img src={Img1} alt="Kalu 1" className="rounded-3xl w-full h-[450px] object-cover shadow-2xl" />
          </div>
          <img
            src={Img2}
            alt="Kalu 2"
            className="rounded-3xl w-full h-[450px] object-cover shadow-lg"
            data-aos="zoom-in"
            data-aos-delay="200"
          />
          <img
            src={Img3}
            alt="Kalu 3"
            className="rounded-3xl w-full h-[450px] object-cover shadow-lg"
            data-aos="zoom-in"
            data-aos-delay="300"
          />
          <div className="col-span-2" data-aos="zoom-in" data-aos-delay="400">
            <img src={Img4} alt="Kalu 4" className="rounded-3xl w-full h-[450px] object-cover shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
