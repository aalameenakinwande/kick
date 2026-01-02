import React, { useEffect, useState } from "react";
import EventFlyer from "../../Images/eventimages/eventflyer.webp";

const KtnModalEvent = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 px-4 py-8 overflow-auto">
      <div className="relative w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-red-600 text-3xl font-bold hover:text-red-500 transition duration-200 z-10"
        >
          &times;
        </button>

        {/* Left Side: Flyer Image */}
        <div className="w-full lg:w-1/2 h-64 lg:h-auto">
          <img
            src={EventFlyer}
            alt="Event Flyer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side: Pure Black Background */}
        <div className="w-full lg:w-1/2 bg-black p-6 sm:p-8 md:p-10 flex flex-col justify-center gap-5 text-white">
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            Your Seven-Figure Story
          </h2>

          <p className="text-lg font-semibold text-gray-300">
            Masterclass on Using Your Mind to Earn Globally
          </p>

          <p className="text-sm sm:text-base text-gray-400">
            A free, one-time 5-hour masterclass for ambitious Nigerians ready
            to break out of the rat race and thrive worldwide.
          </p>

          <div className="space-y-1 text-sm sm:text-base text-gray-300">
            <p><strong className="text-white">Date:</strong> Friday, July 25th, 2025</p>
            <p><strong className="text-white">Time:</strong> 5 PM – 10 PM WAT</p>
          </div>

          <div className="text-sm sm:text-base text-gray-300">
            <p className="font-semibold text-white mb-1">Perks for Attendees:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Access to KTN Originals (private community)</li>
              <li>Digital workbook to turn lessons into action</li>
            </ul>
          </div>

          <div>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdqAVIGDQEk1WIhY5Rvb97QaRqgCAuKSWTzXeH7COJI3kDinA/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow hover:shadow-lg hover:scale-105 text-sm sm:text-base"
            >
              Register
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KtnModalEvent;
