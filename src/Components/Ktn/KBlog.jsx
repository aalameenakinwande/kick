import React, { useRef } from "react";

const KBlog = () => {
  const videoRef = useRef(null);

  const handleVideoEnd = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  return (
    <section className="bg-black text-white">
      {/* HERO SECTION */}
      <div className="relative h-[120vh] overflow-hidden group">

        {/* Video Background */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnd}
          className="absolute inset-0 w-full h-full object-cover transition duration-500 brightness-75 group-hover:brightness-50"
        >
          <source
            src="https://res.cloudinary.com/deofmlywm/video/upload/v1759828394/IMG_2367_1_1_1_1_yuvepm.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Overlays */}
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent transition duration-500 group-hover:via-black/60" />

        {/* CONTENT (FULL LEFT) */}
        <div className="relative z-20 h-full px-6 md:px-20 flex flex-col text-left">

          {/* TEXT AT TOP */}
          <div className="pt-24">
            {/* <h1 className="text-2xl md:text-6xl lg:text-6xl font-bold leading-tight">
    

              Work Stories   
            </h1> */}

            <h2 className="mt-2 lg:mt-4 mb-10 text-xl md:text-4xl lg:text-6xl font-bold leading-tight">
           <span className="text-red-600">Afropreneurship</span> 
            </h2>
             <div className="mt-auto pb-20 flex flex-col md:flex-row gap-4 items-start">
            <a
              href="/afropreneurship"
              className="w-full md:w-auto text-center md:text-left bg-red-600 hover:bg-red-700 text-white font-semibold text-xs md:text-base px-8 py-3 lg:px-10 lg:py-5 xl:text-xl rounded-full transition transform hover:scale-105"
            >
              FEATURE
            </a>
</div>
          </div>

          {/* BUTTONS AT BOTTOM */}
          {/* <div className="mt-auto pb-20 flex flex-col md:flex-row gap-4 items-start">
            <a
              href="/afropreneurship"
              className="w-full md:w-auto text-center md:text-left bg-red-600 hover:bg-red-700 text-white font-semibold text-xs md:text-base px-8 py-3 lg:px-10 lg:py-5 xl:text-xl rounded-full transition transform hover:scale-105"
            >
              FEATURE
            </a>

            <a
              href="/insights"
              className="w-full md:w-auto text-center md:text-left bg-red-600 hover:bg-red-700 text-white font-semibold text-xs md:text-base px-8 py-3 lg:px-10 lg:py-5 xl:text-xl rounded-full transition transform hover:scale-105"
            >
              INSIGHTS
            </a> 
          </div> */}

        </div>
      </div>
    </section>
  );
};

export default KBlog;
