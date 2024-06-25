import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import bima from "../../Images/homeHero.webp";
import './Hero.css'

const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // After component mounts, set loaded to true to trigger animation
    setLoaded(true);
  }, []);

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bima})` }}
    >
      <Navbar /> {/* Include your Navbar component */}
      <div className="relative bg-gray-900 bg-opacity-75 py-44 mt-10 md:py-60 md:mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center ${loaded ? 'slide-in' : ''}`}>
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
              Living life is your role, telling and selling your story is ours
            </h1>
            <p className="mt-10 text-xl text-gray-300">
              We weave narratives to compel your audience with ghostwritten and
              marketing content
            </p>
            <div className="mt-10 flex justify-center">
              <a
                href="https://calendly.com/kalukalu/discovery-call"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#14143a] hover:bg-indigo-600 text-white py-4 px-3 rounded text-sm font-semibold mr-4 transition duration-300"
              >
                Free Discovery Call
              </a>
              <a
                href="/readktn"
                className="inline-block bg-[#14143a] hover:bg-indigo-600 text-white py-4 px-3 rounded text-sm font-semibold ml-4 transition duration-300"
              >
                Read Ktn Blog{" "}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
