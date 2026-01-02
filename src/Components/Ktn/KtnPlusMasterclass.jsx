import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import EventFlyer from "../../Images/eventimages/eventflyer.webp";
import OpenSeason from "../../Images/eventimages/openseason.webp";

export default function KtnPlusSignalRoom() {
  const [activeTab, setActiveTab] = useState("events");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  useEffect(() => {
      AOS.init({ once: true });
    }, []);
  

  // Sample data
  const events = {
    upcoming: null,
    previous: [
      { title: "Your Seven-Figure Story", date: "July 25, 2025", image: EventFlyer },
      { title: "Open Season", date: "April 5, 2025", image: OpenSeason },
    ],
  };

  const workshops = {
    upcoming: null,
    previous: [
      { title: "Intro to Data Science", date: "July 12, 2025", image: EventFlyer },
      { title: "UI/UX Design Essentials", date: "April 22, 2025", image: OpenSeason },
    ],
  };

  const data = activeTab === "events" ? events : workshops;

  // ✅ ConvertKit form handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value;
    const email = e.target.elements.email.value;

    const apiKey = "mc5E05u5e4O7IlLiRJhm5w"; // ⚠️ better keep in .env file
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
        {
          headers: { "Content-Type": "application/json" },
        }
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
      className="min-h-screen text-white px-6 py-12"
      style={{
        background:
          "linear-gradient(to bottom, #000 0%, #0f0f2f 25%, #0f0f2f 75%, #000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 tracking-tight">
          KTN Signal Room
        </h1>

        {/* Tabs */}
        <div className="flex justify-center mb-12 space-x-4">
          <button
            onClick={() => setActiveTab("events")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "events"
                ? "bg-red-600 text-white shadow-lg"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Events
          </button>
          <button
            onClick={() => setActiveTab("workshops")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "workshops"
                ? "bg-red-600 text-white shadow-lg"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Workshops
          </button>
        </div>

        {/* Upcoming Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 border-b border-gray-800 pb-2">
            Upcoming
          </h2>
          {data.upcoming ? (
            <div className="bg-gray-900 rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-xl">{data.upcoming.title}</h3>
              <p className="text-sm text-gray-400">{data.upcoming.date}</p>
            </div>
          ) : (
            <p className="text-gray-400 italic">
              No upcoming {activeTab} at the moment.
            </p>
          )}
        </section>

        {/* Previous Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6 border-b border-gray-800 pb-2">
            Previous
          </h2>
          {data.previous.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.previous.map((item, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl overflow-hidden group shadow-lg"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-96 object-cover transform group-hover:scale-105 transition duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-bold text-xl">{item.title}</h3>
                    <p className="text-sm text-gray-300">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 italic">
              No previous {activeTab} found.
            </p>
          )}
        </section>

        {/* Newsletter Signup */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-10 text-center shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Get updates about {activeTab} straight to your inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto flex flex-col gap-4"
          >
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
                className="px-4 py-3 rounded-lg border-0 text-black focus:ring-2 focus:ring-red-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="px-4 py-3 rounded-lg border-0 text-black focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Row 2: Topic */}
            <input
              type="text"
              placeholder="Topic you're interested in (optional)"
              className="px-4 py-3 rounded-lg border-0 text-black focus:ring-2 focus:ring-red-400"
            />

            {/* Row 3: Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition disabled:opacity-50"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </button>
            </div>

            {/* Message */}
            {message && <p className="mt-4 text-white">{message}</p>}
          </form>
        </section>
      </div>
    </div>
  );
}
