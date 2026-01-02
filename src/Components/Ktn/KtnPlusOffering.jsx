import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const KtnPlusOffering = ({ scrollToWebiner }) => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const tiers = [
    {
      title: "Boardroom Solutions",
      summary: "1:1 advisory and executive communication strategy for C-suites.",
      description: "For boards, CEOs, and heads of mission.",
      quote:
        "1:1 C-suite advisory, brand strategy workshops, keynote speaking engagements tailored to executive-level influence.",
      cta: {
        label: "Inquire for Boardroom Access",
        href: "/contact-us",
      },
    },
    {
      title: "Cohort Trainings",
      summary: "Live cohort-based training for senior marketers, comms execs, and founders.",
      description:
        "Live cohort-based training for senior marketers, comms execs, and founders.",
      quote:
        "4–6 week deep dives into narrative design, market positioning, and communication mastery—delivered live, interactively, and outcome-focused.",
      cta: {
        label: "Join Next Cohort",
        href: "https://docs.google.com/forms/d/e/1FAIpQLSfxzbPKxYxcpacfcFIHR-48g0LH-POplC54RJtdbXvN9y6r4g/viewform",
      },
    },
    // {
    //   title: "Downloadable Resources",
    //   summary: "Growing library of self-paced strategy.",
    //   description: "Growing library of self-paced strategy.",
    //   quote: [
    //     "Narrative Warfare",
    //     "Demand-Driven Messaging",
    //     "How to Be Seen in a Noisy Market",
    //   ],
    //   cta: {
    //     label: "Browse Courses & Frameworks",
    //     action: "scrollToWebiner",
    //   },
    // },
  ];

  return (
    <section className="w-full bg-black text-white py-0 px-4 sm:px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        {/* <div
          className="mb-5 lg:mb-20 text-center"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          <h2 className="text-2xl md:text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight">
            Tiered <span className="text-red-600">Offerings</span>
          </h2>
        </div> */}

        {/* Offer Cards */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        {tiers.map((item, i) => (
  <div
    key={i}
    className="flex flex-col justify-between bg-gradient-to-br from-[#1C1C1C] to-[#0d0d0d] rounded-3xl border border-[#2a2a2a] hover:border-red-600 p-6 sm:p-8 shadow-sm hover:shadow-2xl transition duration-300"
    data-aos="fade-up"
    data-aos-delay={i * 150}
  >
    {/* Title and Description */}
    <div>
      <h3
        className="text-xl md:text-3xl font-bold mb-4 text-white"
        data-aos="fade-right"
        data-aos-delay={i * 150 + 100}
      >
        {item.title}
      </h3>

      <p
        className="text-gray-400 text-sm lg:text-lg mb-6 leading-relaxed"
        data-aos="fade-right"
        data-aos-delay={i * 150 + 200}
      >
        {item.description}
      </p>

      {/* Quote Block */}
      <div
        className="relative pl-5 border-l-4 border-[#721d1d] text-xs sm:text-base lg:text-lg italic text-gray-300"
        data-aos="fade-left"
        data-aos-delay={i * 150 + 300}
      >
        {Array.isArray(item.quote) ? (
          <ul className="list-disc pl-4">
            {item.quote.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        ) : (
          item.quote
        )}
      </div>
    </div>

    {/* CTA */}
    <div className="mt-8" data-aos="zoom-in" data-aos-delay={i * 150 + 400}>
      {item.cta?.action === "scrollToWebiner" ? (
        <button
          onClick={scrollToWebiner}
          className="w-full inline-block text-center bg-red-600 hover:bg-red-700 text-white font-semibold text-sm md:text-base px-8 py-3 lg:px-10 lg:py-5 text-md xl:text-xl rounded-full transition transform hover:scale-105"
        >
          {item.cta.label}
        </button>
      ) : (
        <a
          href={item.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-block text-center bg-red-600 hover:bg-red-700 text-white font-semibold text-sm md:text-base px-8 py-3 lg:px-10 lg:py-5 text-md xl:text-xl rounded-full transition transform hover:scale-105"
        >
          {item.cta.label}
        </a>
      )}
    </div>
  </div>
))}

        </div>
      </div>
    </section>
  );
};

export default KtnPlusOffering;
