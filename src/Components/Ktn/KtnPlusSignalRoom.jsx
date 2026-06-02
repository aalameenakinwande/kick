import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";

import EventFlyer from "../../Images/eventimages/eventflyer.webp";
import OpenSeason from "../../Images/eventimages/openseason.webp";
import NarrativeEngineering from "../../Images/eventimages/narrative_engineering.webp";

export default function KtnPlusSignalRoom() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  // Sample data with links

  const CHANNEL_LINK = "https://www.youtube.com/@kickthenarrative";

  const events = {
    previous: [
      { 
        title: "Narrative Engineering", 
        date: "April 5, 2025", 
        image: NarrativeEngineering, 
        link: CHANNEL_LINK
      },
      { 
        title: "Your Seven-Figure Story", 
        date: "July 25, 2025", 
        image: EventFlyer, 
        link: CHANNEL_LINK
      },
      { 
        title: "Open Season", 
        date: "April 5, 2025", 
        image: OpenSeason, 
        link: CHANNEL_LINK
      },
         
    ],
  };

  // ✅ ConvertKit form handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value;
    const email = e.target.elements.email.value;

    const apiKey = "mc5E05u5e4O7IlLiRJhm5w"; // ⚠️ move to .env
    const formId = "7263348";

    try {
      setLoading(true);
      setMessage("");

      await axios.post(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          api_key: apiKey,
          email,
          first_name: name,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      setMessage("✅ Subscribed successfully!");
      e.target.reset();
    } catch (error) {
      console.error(error);
      setMessage("❌ Subscription failed. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white px-6 py-4 lg:py-12"
      style={{
        background:
          "linear-gradient(to bottom, #000 0%, #0f0f2f 25%, #0f0f2f 75%, #000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2
          className="text-2xl md:text-4xl xl:text-4xl  text-center mt-10 font-extrabold mb-5 lg:mb-16"
          data-aos="fade-down"
          data-aos-delay="150"
          data-aos-duration="1000"
        >
Community Resources         </h2>
        {/* <p
          className="text-gray-300 max-w-5xl mx-auto text-sm md:text-lg leading-relaxed text-center mb-10 xl:mb-16"
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-duration="1000"
        >
Community Resources        </p> */}

        {/* Previous Section */}
        <section className="mb-16">
          {events.previous.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.previous.map((item, idx) => (
               <div
  key={idx}
  onClick={() => {
    if (item.link) window.open(item.link, "_blank");
  }}
  className={`relative rounded-2xl overflow-hidden group shadow-lg block cursor-pointer ${
    !item.link && "cursor-not-allowed"
  }`}
>

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-96 object-contain transform group-hover:scale-105 transition duration-500"
                  />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
      <h3 className="font-bold text-xl">{item.title}</h3>
      {item.title === "Narrative Engineering" ? (
        <p className="text-sm lg:text-lg text-red-500 font-semibold animate-pulse">
          LIVE WEEKLY
        </p>
      ) : (
        <p className="text-sm text-gray-300">{item.date}</p>
      )}
    </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 italic">No previous events found.</p>
          )}
        </section>

        {/* Newsletter Signup */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-5 lg:p-10 text-center shadow-lg">
          <h2 className="text-lg lg:text-3xl font-bold mb-4">Act First</h2>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto text-sm lg:text-lg">
            Get updates straight to your inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
                className="px-4 py-3 lg:px-6 xl:py-4 text-sm lg:text-md rounded-lg border-0 text-black focus:ring-2 focus:ring-red-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="px-4 py-3 lg:px-6 xl:py-4 text-sm lg:text-md rounded-lg border-0 text-black focus:ring-2 focus:ring-red-400"
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 lg:px-16 xl:py-5 text-lg bg-black text-white rounded-lg font-semibold hover:bg-gray-900  disabled:opacity-50 transition transform hover:scale-105"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </button>
            </div>

            {message && <p className="mt-4 text-white">{message}</p>}
          </form>
        </section>
      </div>
    </div>
  );
}
