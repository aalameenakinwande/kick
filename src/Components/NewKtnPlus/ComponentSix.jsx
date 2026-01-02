import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import EventFlyer from "../../Images/eventimages/eventflyer.webp"; // Add your own per event if needed
import OpenSeason from "../../Images/eventimages/openseason.webp"; // Add your own per event if needed

const pastEvents = [
  {
     title: "Your Seven-Figure Story",
    date: "July 25, 2025",
    description: "Masterclass on using your mind to earn globally",
    image: EventFlyer,
  },
  {
 title: "Open Season",
    date: "April 5, 2025",
    description: "We're the elites of tomorrow, let's network and rave together!",
    image: OpenSeason,
  },
];

const ComponentSix = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  useEffect(() => {
    AOS.init({ once: true });
  }, []);
const renderPastEvents = () =>
  pastEvents.map((event, i) => {
    const eventContent = (
      <div
        key={i}
        className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
        data-aos="fade-up"
        data-aos-delay={i * 100}
      >
        {/* Flyer as Background */}
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-96 object-contain transform group-hover:scale-105 transition duration-300"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 flex flex-col justify-end">
          <h4 className="text-white text-xl xl:text-2xl font-bold">{event.title}</h4>
          <p className="text-red-400 text-sm xl:text-lg mt-1">{event.date}</p>
        </div>
      </div>
    );

    // If second event (index 1), make it clickable
    if (i === 1) {
      return (
        <a
          key={i}
          href="https://www.youtube.com/watch?v=oKn5X5MvIgM"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {eventContent}
        </a>
      );
    }

    return eventContent;
  });



  return (
    <section className="font-playfair bg-gradient-to-b from-black via-[#0f0f2f] to-black text-white px-6 py-16 xl:py-28">
      <div className="max-w-[1440px] mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold mb-4">Events</h2>
          <h1 className="text-xl md:text-xl xl:text-3xl text-gray-300">
            We host webinars and events that rewire how you think, build, and win.
          </h1>
           <p className="text-lg md:text-xl xl:text-2xl mt-1 text-gray-300">
Be the first to know when the next session is live — straight to your inbox.

          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-10">
          {["upcoming", "past"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 text-sm md:text-base rounded-full font-medium transition ${
                activeTab === tab
                  ? "bg-red-600 text-white"
                  : "bg-white/10 text-gray-400 hover:bg-white/20"
              }`}
            >
              {tab === "upcoming" ? "Upcoming Events" : "Past Events"}
            </button>
          ))}
        </div>

        {/* Conditional Content */}
        {activeTab === "past" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
            {renderPastEvents()}
          </div>
        ) : null}

        {/* Newsletter Form – Always Visible */}
        <div className="w-full max-w-xl mx-auto bg-white/5 p-8 rounded-xl shadow-xl backdrop-blur-sm">
          {/* <h3 className="text-white text-2xl lg:text-3xl font-bold mb-4 text-center">
            Stay in the Loop
          </h3> */}
          {/* <p className="text-gray-300 text-center mb-6 text-sm lg:text-lg">
            Get updates on upcoming Open Season events, exclusive webinars, and insights from KTN+.
          </p> */}

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-4 rounded-md bg-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-4 rounded-md bg-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 outline-none"
            />
            <textarea
              placeholder="Topics you're interested in (optional)"
              className="px-4 py-4 rounded-md bg-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 outline-none resize-none h-24"
            />
            <button
              type="submit"
              className="inline-block text-center bg-red-600 hover:bg-red-700 text-white font-semibold text-sm md:text-base px-8 py-3 lg:px-10 lg:py-5 text-md xl:text-xl rounded-full transition transform hover:scale-105"
            >
JOIN            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ComponentSix;
