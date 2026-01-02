import { useEffect, useState } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

export default function IntereactNewsletter() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShowPopup(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value;
    const email = e.target.elements.email.value;

    const apiKey = "mc5E05u5e4O7IlLiRJhm5w";
    const formId = "7263348";

    try {
      const response = await axios.post(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          api_key: apiKey,
          email,
          first_name: name,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Response:", response.data);
      if (response.data.subscription) {
        alert("Please check your email to confirm your subscription");
        setShowPopup(false);
      } else {
        alert("Subscription failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error);
      alert("Error occurred. Please try again later.");
    }
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div
        className="relative bg-gradient-to-br from-[#0c145b] via-[#737373] to-[#002772] rounded-2xl shadow-2xl p-10 md:p-16 max-w-4xl w-full mx-4 animate-fadeIn"
        data-aos="fade-up"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white text-3xl md:text-4xl hover:text-gray-300 transition"
          aria-label="Close"
        >
          &times;
        </button>

        <h2 className="text-2xl md:text-5xl font-bold text-white mb-6">
          Subscribe to our Newsletter
        </h2>
        <p className="text-gray-200 mb-8 text-lg lg:text-xl">
We’ll send you strategies and systems industry leaders use to stay ahead.        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4 text-base md:text-lg"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            required
            className="flex-1 border border-gray-300 rounded-lg px-2 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            required
            className="flex-1 border border-gray-300 rounded-lg px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <button
            type="submit"
            className="bg-[#1d3072] text-white px-8 py-4 rounded-lg font-semibold hover:brightness-110 hover:bg-[#949a84] transition w-full md:w-auto"
          >
            Let's get started
          </button>
        </form>
      </div>
    </div>
  );
}
