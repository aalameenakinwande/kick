import React, { useState } from "react";
import { motion } from "framer-motion";
import AfroPdf from "../../../Document/afropreneurship.pdf";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What is Magnet System? Who is it for?",
      answer:
        "The Magnet System is our strategy sprint for brands that want to dominate their space. We build the narrative, positioning, and marketing architecture that make you the obvious choice. It’s for founders, executives, and organizations ready to scale influence. You leave with a clear story, positioning blueprint, messaging hierarchy, and a go-to-market plan you can execute immediately.",
    },
    {
      question: "How does Kick & Co drive marketing and communications?",
      answer:
        "Our Agency System and Kick The Narrative (KTN) Community. With Agency System, we run the entire marketing operation. We handle teams, systems, tools, and campaigns needed to make ongoing strategy work in real life. KTN Community is made up of talented people and trusted partners. They get access to our methods and IP, and we work with them to deliver across our client portfolios.",
    },
    {
      question: "How does Kick the Narrative fit into all this?",
      answer: (
        <>
          <p>
            Kick the Narrative is our media arm. It’s how we test ideas in the
            market and build cultural resonance. It feeds insights into strategy
            and amplifies everything we create. Strategy builds the system. KTN
            drives the signal.
          </p>
          <div className="mt-4">
            <a
              href="https://www.linkedin.com/company/kickthenarrative/about/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Visit our LinkedIn page →
            </a>
          </div>
        </>
      ),
    },
    {
      question: "Can you share a client example?",
      answer: (
        <>
          A client came to us with a strong product but no clear story. Magnet
          System clarified its positioning. Agency System rolled out the
          campaigns. KTN amplified the message through a feature documentary.
          They doubled inbound leads.{" "}
          <a
            href={AfroPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Read the case study →
          </a>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto p-6 lg:p-10 bg-gray-50 font-playfair overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
          {/* Left Section */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl xl:text-6xl text-gray-900">
              FAQ
            </h2>
            <p className="mt-5 text-md xl:text-xl">
              Common questions we get about working together.
            </p>

            {/* Ask Fresh Question Button */}
            <div className="mt-10 flex" data-aos="fade-up" data-aos-delay="400">
              <a
                href="https://t.me/kalukaluT1O"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg bg-[#1d3072] text-white sm:text-base md:text-md 2xl:text-2xl px-4 py-3 lg:px-5 lg:py-3 rounded-md transition duration-300 will-change-transform hover:bg-[#949a84] hover:text-black hover:scale-105"
              >
                Ask Fresh Question
              </a>
            </div>
          </motion.div>

          {/* Right Section */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {faqData.map((item, index) => (
              <div key={index} className="border-t border-gray-300 pt-4">
                <div
                  className="flex justify-between items-center cursor-pointer text-gray-900"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-md md:text-xl xl:text-xl font-medium">
                    {item.question}
                  </h3>
                  <span className="text-lg font-bold">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </div>
                {activeIndex === index && (
                  <div className="mt-2 text-gray-700 xl:text-lg">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <hr className="border-t border-gray-300 mt-10 max-w-sm md:max-w-7xl mx-auto" />
    </>
  );
};

export default Faq;
