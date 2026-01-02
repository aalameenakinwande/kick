import React, { useState, useEffect } from "react";

const QrPopup = ({ qrImage }) => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 animate-fadeIn">
          <div className="bg-gray-900 text-white rounded-3xl shadow-2xl p-5 md:p-16 max-w-4xl w-full relative transform transition-transform duration-300 scale-95 animate-scaleUp text-center">
            
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-200 text-3xl font-bold"
            >
              ✕
            </button>

            {/* Popup Heading */}
            <h2 className="text-2xl mt-10 lg:mt-0 md:text-4xl font-bold mb-6">
              KTN Signal Room
            </h2>

            {/* QR Code */}
            <div className="flex justify-center mb-8">
              <img
                src={qrImage}
                alt="LinkedIn QR Code"
                className="w-64  lg:w-96 h-64 md:w-72 md:h-96 rounded-lg shadow-lg"
              />
            </div>

            {/* Join Button */}
            <a
              href="https://www.linkedin.com/groups/15412007/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1d3072] text-white sm:text-base md:text-xl 2xl:text-2xl px-5 py-3 font-playfair rounded-md transition duration-300 transform hover:bg-[#949a84] hover:scale-105"
            >
              Join via Link
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default QrPopup;
