import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const KtnPlusProposition = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="w-full bg-black text-white px-6 py-10 lg:py-20">
      <div className="max-w-[1440px] mx-auto text-center">
        {/* Section Header */}
        <h2
          className="text-2xl md:text-4xl xl:text-5xl font-extrabold mb-4"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          Core Value Proposition
        </h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-5 xl:mt-20">
          {/* Relevance */}
          <div
            className="bg-[#111] rounded-xl p-6 border border-gray-800 hover:border-red-600 transition"
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="1000"
          >
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-bold mb-3 text-white">
              Relevance
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm lg:text-md xl:text-lg">
              Weekly strategy drops, insights, and tools to keep you ahead of the noise.
            </p>
          </div>

          {/* Revenue */}
          <div
            className="bg-[#111] rounded-xl p-6 border border-gray-800 hover:border-red-600 transition"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-bold mb-3 text-white">
              Revenue
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm lg:text-md xl:text-lg">
              Turn insights into income—tested frameworks and live events that drive bottom-line growth.
            </p>
          </div>

          {/* Reach */}
          <div
            className="bg-[#111] rounded-xl p-6 border border-gray-800 hover:border-red-600 transition"
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="1000"
          >
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-bold mb-3 text-white">
              Reach
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm lg:text-md xl:text-lg">
              Build a narrative that travels—position your story to the world and join the global conversation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KtnPlusProposition;
