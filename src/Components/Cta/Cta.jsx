import React from "react";

const Cta = () => {
  return (
    <div className="flex flex-col md:flex-row bg-blue-100 p-4 md:p-10">
      <div className="flex-1 text-black text-sm md:text-lg md:pr-4">
        We’re ready to meet if you have books in you, Your business deserves
        exponential growth or you have a brand the world must know.
      </div>
      <a
        href="https://calendly.com/kalukalu/discovery-call"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 md:mt-0 md:ml-4 block bg-blue-500 hover:bg-red-600 text-white font-bold py-2 px-4 md:py-4 md:px-4 rounded text-center
                   sm:py-3 sm:px-6 sm:text-sm"
        // Adjusted padding and margins for better mobile and larger screen layout
      >
        LET'S MEET
      </a>
    </div>
  );
};

export default Cta;
