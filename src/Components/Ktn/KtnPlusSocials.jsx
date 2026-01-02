import React from "react";

import BannerImage from "../../Images/eventimages/mmock.webp";

const platforms = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/show/68Ii6MIniyA9NaOR4w975c",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  },
  {
    name: "Apple Podcasts",
    url: "https://podcasts.apple.com/us/podcast/kick-the-narrative/id1796561728",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Podcasts_%28iOS%29.svg/640px-Podcasts_%28iOS%29.svg.png",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@kickthenarrative",
    logo: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
  },
];

const KtnPlusSocials = () => {
  return (
    <>
      {/* In-House Media Section */}
      <section className="relative bg-black text-white overflow-hidden">

        {/* Main Content */}
        <div className="relative z-10 max-w-[1920px] mx-auto px-4 sm:px-6 py-16 sm:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <img
              src={BannerImage}
              alt="Kick The Narrative Cover"
              loading="lazy"
              className="w-full max-w-none h-[30vh] xl:h-[60vh] object-cover lg:object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              Kick The Narrative
            </h2>

            <p className="text-base sm:text-lg xl:text-xl text-gray-300 max-w-md mx-auto lg:mx-0 mb-6">
              Sharing stories that inspire what's next for builders of tomorrow{" "}
            </p>

            {/* <p className="text-base sm:text-lg text-gray-300 max-w-md mx-auto lg:mx-0 mb-6">
Kick & Co doesn’t just talk executive marketing and brand building — KTN is the proof we live it  </p> */}

            {/* Host Info */}
            {/* <div className="flex flex-col items-center lg:items-start mb-10">
        <img
          src={Img3}
          alt="Host"
          className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full border-2 border-white shadow-lg"
        />
        <div className="text-gray-400 text-sm sm:text-md mt-2">Host</div>
      </div> */}

            {/* Subheading & Description */}
            <div className="mb-8">
              {/* <h3 className="text-xl sm:text-xl lg:text-2xl font-semibold text-red-600 mb-2">
          Our In-House Media Machine
        </h3> */}
              {/* <p className="text-gray-400 text-md sm:text-base max-w-lg mx-auto lg:mx-0">
Kick & Co doesn’t just talk executive marketing and brand building — KTN is the proof we live it.        </p> */}
            </div>

            {/* Features List with Timeline */}
            {/* <div className="relative mb-10 px-2">
        <div className="absolute top-6 bottom-6 left-9 w-px bg-gray-600 z-0 hidden sm:block" />
        <div className="space-y-10 relative z-10">
          {[
            {
              title: "Experiment",
              text: "KTN is where we test strategies and frameworks in the real world.",
            },
            {
              title: "Refine",
              text: "We share what we learn—what works, what doesn’t, and why.",
            },
            {
              title: "Scale",
              text: "We package insights and execution assets to help you move faster, smarter, and with greater impact.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 sm:gap-6"
              data-aos="fade-up"
              data-aos-delay={`${index * 200}`}
              data-aos-duration="1000"
            >
              <div className="relative z-10  hidden sm:block">
                <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full border-2 border-red-600 text-red-600 flex items-center justify-center font-bold text-lg bg-black">
            {index + 1}
          </div>
              </div>
              <div>
                <h3 className="text-lg text-start sm:text-xl font-semibold mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-start text-md sm:text-base leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div> */}

            {/* CTA Text */}
            <p className="text-red-600 font-semibold text-sm sm:text-base lg:text-xl pt-0 mb-4">
              Watch on YouTube, listen anywhere.{" "}
              <a
                href="https://www.youtube.com/@kickthenarrative"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition"
              >
                Explore all episodes
              </a>
            </p>

            {/* Platform Links */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
              {platforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 px-4 sm:px-6 py-2 sm:py-3 rounded-full flex items-center gap-2 sm:gap-3 transition"
                >
                  <img
                    src={platform.logo}
                    alt={platform.name}
                    loading="lazy"
                    className="h-5 w-5 sm:h-6 sm:w-6 object-contain"
                  />
                  <span className="text-sm sm:text-base text-white font-medium">
                    {platform.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default KtnPlusSocials;
