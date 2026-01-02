import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { CheckCircle } from "lucide-react";

const Price = () => {
  const [voted, setVoted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const offers = [
    {
      title: "Agency System",
      description:
        "Delivering end-to-end marketing operations for leaders and businesses that want to expand influence, automate communication, and scale brand presence.",
      includes: [
        "Brand Marketing operations",
        "CRM Automation",
        "Demand generation & Sustenance",
        "Brand Content & Campaigns",
        "Enterprise Digital Marketing",
      ],
      quote:
        "We run your marketing backend so you can focus on leadership, vision, and growth.",
    },
    {
      title: "Magnet System",
      description:
        "For leaders, businesses, and brands that want to own their narrative, command attention, and establish industry authority.",
      includes: [
        "Executive branding",
        "Company Go to Market",
        "Automated Content Ecosystem",
        "Media presence synchronization",
        "Kick the narrative (KTN) Feature",
      ],
      quote:
        "We turn your leadership into a magnetic force; attracting opportunities, authority, and revenue.",
    },
  ];

  return (
    <section className="w-full bg-black text-white py-20 px-4 sm:px-6 font-playfair">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 lg:mb-28" data-aos="fade-up">
          <span className="font-medium px-6 py-3 bg-[#1d3072] text-md md:text-lg 2xl:text-2xl text-white rounded-full">
            Offers
          </span>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {offers.map((item, i) => (
            <div
              key={i}
              className="h-full flex flex-col bg-gradient-to-br from-[#1C1C1C] to-[#111] rounded-2xl border border-[#2a2a2a] p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              {/* Top */}
              <div className="mb-6 min-h-[140px]">
                <h3 className="text-xl sm:text-2xl xl:text-3xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Middle */}
              <div className="flex-grow">
                <p className="uppercase text-gray-400 font-semibold text-sm mb-3">
                  Includes:
                </p>
                <ul className="space-y-3">
                  {item.includes.map((inc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-md md:text-lg text-gray-300"
                    >
                      <CheckCircle className="text-[#1d3072] w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom */}
              <blockquote className="mt-8 italic text-gray-400 border-l-4 border-[#1d3072] pl-4 text-md md:text-lg">
                “{item.quote}”
              </blockquote>
            </div>
          ))}
        </div>

        {/* Poll Section */}
        <div
          className="mt-10 xl:mt-20 text-center bg-gradient-to-br from-[#1C1C1C] to-[#0f0f0f] rounded-2xl p-5 lg:p-10 border border-[#2a2a2a] shadow-xl"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h3 className="text-md sm:text-2xl font-semibold mb-5 xl:mb-8">
            Everybody wants to grow and win, correct?
          </h3>

          {!voted ? (
            <button
              onClick={() => setVoted(true)}
              className="text-lg md:text-xl font-semibold bg-[#1d3072] px-4 py-3 lg:px-5 lg:py-3 rounded-full transition duration-300 will-change-transform hover:bg-[#949a84] hover:text-black hover:scale-105"
            >
              ✅ 
            </button>
          ) : (
            <div className="space-y-4">
              <p className="text-green-400 text-sm md:text-xl font-medium">
                Thank you for your response! 
              </p>
              {/* Fake poll bar for style */}
              <div className="w-full max-w-md mx-auto bg-gray-700 rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-[#1d3072] to-green-500 h-4 w-full animate-[grow_1.5s_ease-out_forwards]"></div>
              </div>
<p className="text-green-400 font-medium text-xs xl:text-sm">100% got it right! </p>
            </div>
          )}
        </div>
      </div>

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes grow {
            from { width: 0; }
            to { width: 100%; }
          }
        `}
      </style>
    </section>
  );
};

export default Price;
