import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faChessKnight,
  faCogs,
  faProjectDiagram,
} from "@fortawesome/free-solid-svg-icons";

const cardsData = [
  {
    id: 1,
    title: "Strategy",
    paragraph1: "Define brand purpose",
    paragraph2: "Create market avatars",
    paragraph3: "Establish M&C frameworks",
    icon: faChessKnight,
  },
  {
    id: 2,
    title: "System",
    paragraph1: "Build content systems",
    paragraph2: "Optimize production and distribution",
    paragraph3: "Establish content lifecycle",
    icon: faCogs,
  },
  {
    id: 3,
    title: "Operation",
    paragraph1: "Develop models for systems and content",
    paragraph2: "Draw insight from collated data",
    paragraph3: "Optimize production and distribution",
    icon: faProjectDiagram,
  },
];

const DesktopWorkflow = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [cards, setCards] = useState(cardsData);

  const nextSlide = () => {
    setCards((prev) => [...prev.slice(1), prev[0]]);
    setActiveIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCards((prev) => [
      prev[prev.length - 1],
      ...prev.slice(0, prev.length - 1),
    ]);
    setActiveIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  return (
    <div className="flex flex-col items-center justify-center w-full py-20 space-y-20 overflow-hidden font-playfair">
      <div className="text-center mb-10">
        <span className="font-medium px-6 py-3 bg-[#1d3072] text-md md:text-lg 2xl:text-2xl text-white rounded-full">
           Workflow
        </span>
      </div>

      <div
        className="flex items-center gap-6 w-full justify-center"
        data-aos="fade-up"
      >
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`p-6 w-[650px] h-[450px] rounded-lg shadow-md flex items-center space-x-4 duration-300 relative bg-cover bg-center ${
              index === 1 ? "scale-110" : "scale-90"
            }`}
            style={{
              background: "linear-gradient(135deg, #0c145b, #737373, #002772)",
            }}
          >
            {/* Left: Text */}
            <div className="flex-3 2xl:flex-1 text-white">
              <h3 className="text-2xl 2xl:text-5xl font-semibold mb-8">
                {card.title}
              </h3>
              <p className="mt-2 text-sm xl:text-xl whitespace-nowrap">▪ {card.paragraph1}</p>
<p className="mt-2 text-sm xl:text-xl whitespace-nowrap">▪ {card.paragraph2}</p>
<p className="mt-2 text-sm xl:text-xl whitespace-nowrap">▪ {card.paragraph3}</p>

            </div>

            {/* Right: Spinning Shape with Icon */}
            <div className="relative w-64 h-96 flex items-center justify-center">
              <div className="w-40 h-40 flex items-center justify-center rounded-full bg-white/20 border-4 border-white shadow-lg animate-[spin_8s_linear_infinite]">
                <FontAwesomeIcon
                  icon={card.icon}
                  className="text-white text-6xl"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex space-x-10 mt-12" data-aos="zoom-in">
        <button
          onClick={prevSlide}
          className="bg-[#2f3e6e] text-white hover:text-black hover:bg-white px-4 py-2 rounded-md shadow-md z-10"
          aria-label="Previous Slide"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <div className="flex space-x-2 mt-4">
          {cards.map((_, index) => (
            <div
              key={index}
              className={`h-1 ${
                activeIndex === index ? "w-20 bg-[#1d3072]" : "w-4 bg-gray-400"
              } transition-all rounded`}
            ></div>
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="bg-[#1d3072] text-white hover:text-black hover:bg-white px-4 py-2 rounded-md shadow-md z-10"
          aria-label="Next Slide"
        >
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>
    </div>
  );
};

export default DesktopWorkflow;



// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { FaCogs } from "react-icons/fa";
// import { SiKickstarter } from "react-icons/si";

// const Workflow = () => {
//   const [step, setStep] = useState(0);

//   const steps = [
//     { id: 1, title: "Step One", desc: "Kickoff and brainstorming" },
//     { id: 2, title: "Step Two", desc: "Strategy and planning" },
//     { id: 3, title: "Step Three", desc: "Execution and delivery" },
//   ];

//   const handleNext = () => {
//     setStep((prev) => (prev + 1) % steps.length);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#181349] to-[#0a0a0f] px-6">
//       {/* Logo as Button */}
//       <motion.button
//         whileTap={{ scale: 0.9, rotate: 25 }}
//         onClick={handleNext}
//         className="p-4 rounded-full bg-gradient-to-r from-[#BD9A35] to-[#f3e8c3] shadow-xl mb-12"
//       >
//         <SiKickstarter className="text-4xl text-[#181349]" />
//       </motion.button>

//       {/* Workflow Steps */}
//       <div className="flex gap-6">
//         {steps.map((s, index) => (
//           <motion.div
//             key={s.id}
//             animate={{
//               scale: step === index ? 1.05 : 0.95,
//               rotate: step === index ? 0 : -2,
//               opacity: step === index ? 1 : 0.5,
//             }}
//             transition={{ type: "spring", stiffness: 200, damping: 15 }}
//             className="relative w-64 h-72 rounded-2xl backdrop-blur-lg bg-white/10 shadow-2xl border border-white/20 p-6 flex flex-col items-center justify-center text-center"
//           >
//             <FaCogs className="text-[#BD9A35] text-5xl mb-4" />
//             <h2 className="text-xl font-bold text-white">{s.title}</h2>
//             <p className="text-gray-300 mt-2">{s.desc}</p>

//             {/* Glow Effect */}
//             <div className="absolute inset-0 rounded-2xl border border-[#BD9A35]/40 shadow-[0_0_40px_#BD9A35] opacity-0 hover:opacity-100 transition"></div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Workflow;
