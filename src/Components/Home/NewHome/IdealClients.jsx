import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const points = [
  "You want a proper marketing strategy that shapes your story and amplifies it globally.",
  "You’re a founder or boardroom leader ready to own the spotlight and turn your narrative into growth.",
  "You’re scaling fast and need bold communications that keep pace from day one.",
  "You’re focused on clarity, cultural relevance, and legacy impact.",
];

const IdealClients = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="text-white py-24 px-6 bg-black relative overflow-hidden font-playfair">
      <div className="max-w-[1440px] mx-auto">
        {/* Accent Bar */}
        <div className="h-1 w-24 bg-gradient-to-r from-[#1d3072] to-transparent mb-6 mx-auto" />

        {/* Heading */}
        <h2
          className="text-xl md:text-3xl text-center font-bold lg:mb-6 tracking-tight"
          data-aos="fade-up"
        >
You’re our ideal partner if        </h2>

        <p
          className="text-lg md:text-xl text-center text-[#F3F3F3] mb-16 max-w-3xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Optional supporting paragraph here if needed */}
        </p>

        {/* Points */}
        <div className="grid md:grid-cols-2 gap-10">
          {points.map((point, i) => (
            <div
              key={i}
              className="flex items-start gap-4 group"
              data-aos="fade-up"
              data-aos-delay={100 + i * 50}
            >
              <div className="mt-1">
                <div className="w-4 h-4 rounded-full bg-[#1d3072] group-hover:scale-110 transition transform duration-300" />
              </div>
              <p className="text-md md:text-xl  text-[#EDEDED] leading-relaxed">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#BD9A35] opacity-10 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default IdealClients;
