import React, { useState } from "react";
import { motion } from "framer-motion";
import AfroPdf from "../../Document/afropreneurship.pdf";

const ContactFaq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

   const faqData = [
   {
     question: "What is the Magnet System, and who is it for?",
     answer:
       "The Magnet System is our strategy sprint for brands that want to dominate their space. We build the narrative, positioning, and marketing architecture that make you the obvious choice. It’s for founders, executives, and organizations ready to scale influence. You leave with a clear story, positioning blueprint, messaging hierarchy, and a go-to-market plan you can execute immediately.",
   },
   {
     question: "How does the Agency System support the strategy?",
     answer:
       "The Agency System turns strategy into execution. We build and run the content, campaigns, and media plays that bring your Magnet System to life. Think of it as your marketing engine- focused, creative, and built to scale.",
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
           <iframe
             src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7377311612774469632?collapsed=1"
             height="567"
             width="504"
             frameBorder="0"
             allowFullScreen
             title="Embedded post"
             className="w-full max-w-lg"
           ></iframe>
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
         campaigns. KTN amplified the message through a feature documentary. They
         doubled inbound leads.{" "}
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
      <div className="max-w-7xl mx-auto p-6 lg:p-10 font-playfair overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 py-10">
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
        <button
  onClick={() => window.open("https://t.me/kalukaluT1O", "_blank", "noopener,noreferrer")}
  className="mt-4 xl:mt-10 relative z-10 text-sm bg-[#1d3072] text-white md:text-lg 2xl:text-2xl px-6 py-3 rounded-md font-semibold shadow-lg transition duration-300 hover:bg-[#949a84] hover:text-black hover:scale-105"
>
  Ask Fresh Question
</button>


   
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
  <div className="mt-2 text-gray-700 xl:text-lg">{item.answer}</div>
)}

              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ContactFaq;
