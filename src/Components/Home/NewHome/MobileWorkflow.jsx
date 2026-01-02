import { useState } from "react";
import { Dialog } from "@headlessui/react";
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

const MobileWorkflow = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === cardsData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? cardsData.length - 1 : prev - 1));
  };

  return (
    <div className="flex flex-col items-center justify-center w-full py-16 space-y-10 font-playfair">
      {/* Title */}
      <div className="text-center mb-4">
        <span
          className="font-medium px-6 py-3 bg-[#1d3072] text-md md:text-lg 2xl:text-2xl text-white rounded-full"
          data-aos="fade-up"
        >
           Workflow
        </span>
      </div>

      {/* Card */}
      <div
        className="flex flex-col items-center gap-6 w-11/12 justify-start bg-cover bg-center p-6 rounded-lg shadow-md"
        style={{
          background:
            "linear-gradient(135deg, #0c145b, #737373, #002772)",
        }}
      >
        {/* Icon (spinning) */}
        <div className="relative w-40 h-40 flex items-center justify-center mb-0">
          <div className="w-32 h-32 flex items-center justify-center rounded-full bg-white/20 border-4 border-white shadow-lg animate-[spin_8s_linear_infinite]">
            <FontAwesomeIcon
              icon={cardsData[activeIndex].icon}
              className="text-white text-5xl"
            />
          </div>
        </div>

        {/* Text */}
        <div className="text-white text-center w-full">
          <h3 className="text-xl md:text-3xl 2xl:text-4xl font-semibold mb-4">
            {cardsData[activeIndex].title}
          </h3>
          <p className="mt-2 text-sm whitespace-nowrap">
            ▪ {cardsData[activeIndex].paragraph1}
          </p>
          <p className="mt-2 text-sm whitespace-nowrap">
            ▪ {cardsData[activeIndex].paragraph2}
          </p>
          <p className="mt-2 text-sm whitespace-nowrap">
            ▪ {cardsData[activeIndex].paragraph3}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex space-x-10 mt-12">
        <button
          onClick={prevSlide}
          className="bg-[#2f3e6e] text-white hover:text-black hover:bg-white px-4 py-2 rounded-md shadow-md"
          aria-label="Previous Slide"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <div className="flex space-x-2 mt-4">
          {cardsData.map((_, index) => (
            <div
              key={index}
              className={`h-1 ${
                activeIndex === index
                  ? "w-20 bg-[#1d3072]"
                  : "w-4 bg-gray-400"
              } transition-all rounded`}
            ></div>
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="bg-[#1d3072] text-white hover:text-black hover:bg-white px-4 py-2 rounded-md shadow-md"
          aria-label="Next Slide"
        >
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>
    </div>
  );
};

export default MobileWorkflow;
