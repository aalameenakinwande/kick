import React, { useEffect, useState } from "react";
import CopywritingImage from "../../../Images/pages/copyImage.webp";

import Donnie from "../../../Images/testimonialpics/donnie.webp";
import Megan from "../../../Images/testimonialpics/megan.webp";
import Solaru from "../../../Images/testimonialpics/solaru.webp";
import Path from "../../Home/Path";

const teamMembers = [
  {
    name: "Megan Tribble",
    role: (
      <>
        Content Marketer and Coach,
        <br />
        Danville, Indiana, United States.
      </>
    ),
    imgSrc: Megan,
    description:
      "Love the direction you went with the narrative, fantastic writing. Gosh, I can just imagine the types of people who would benefit from YOU telling their story, you’re creating artwork with words– fantastic. Keep up the good work.",
  },
  {
    name: "Donnie McFall, MBA",
    role: (
      <>
        Owner of McFall Consulting Inc.,
        <br />
        Minneapolis, Minnesota, United States.
      </>
    ),
    imgSrc: Donnie,
    description:
      "This team is an awesome team. Truly awesome. That word is overused, but you truly fill that word with meaning. It is truly an honor to read your work.",
  },
  {
    name: "Elizabeth Solaru",
    role: (
      <>
        Director, Luxury Business Emporium,
        <br />
        London Area, United Kingdom.
      </>
    ),
    imgSrc: Solaru,
    description:
      "Contextualization and personalization are what AI is lacking right now. There will always be a need for great writers like Kick’s.",
  },
];

const EmailOutreach = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // After component mounts, set loaded to true to trigger animation
    setLoaded(true);
  }, []);

  const [selectedMember, setSelectedMember] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden"; // Disable scroll
  };

  const closeModal = () => {
    setSelectedMember(null);
    setIsModalOpen(false);
    document.body.style.overflow = "auto"; // Enable scroll
  };
  return (
    <>
      <div
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${CopywritingImage})` }}
      >
        <div className="relative bg-gray-900 bg-opacity-75 py-44 mt-10 md:py-60 md:mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center ${loaded ? "slide-in" : ""}`}>
              <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                We use words to paint pictures so your audience pays attention
                and money{" "}
              </h1>
              <p className="mt-10 text-xl text-gray-300">
                "High conversion" sales emails, call scripts, and pitches are
                just arguments; You must speak with a good volume of qualified
                leads using compelling arguments- We deliver and clients blow
                our trumpet!{" "}
              </p>
              <div className="mt-10 flex justify-center">
                <a
                  href="https://calendly.com/kalukalu/discovery-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#14143a] hover:bg-indigo-600 text-white py-4 px-3 rounded-lg text-sm font-semibold mr-4 transition duration-300"
                >
                  Free Discovery Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto p-6 max-w-7xl py-16">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-20 text-center">
          Great People Blow Our Trumpet
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center relative group">
              <div className="relative w-32 h-32 mx-auto">
                <img
                  src={member.imgSrc}
                  alt={member.name}
                  className="rounded-full w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-blue-500 opacity-0 transition-opacity duration-300 group-hover:opacity-80 cursor-pointer"
                  onClick={() => openModal(member)}
                >
                  <span className="text-white text-md font-bold">
                    READ MORE
                  </span>
                </div>
              </div>
              <h3 className="mt-4 text-md font-medium">{member.name}</h3>
              <p className="text-gray-600" style={{ fontSize: "12px" }}>
                {member.role}
              </p>
            </div>
          ))}
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center relative max-w-md mx-auto">
              <button
                className="absolute top-2 right-2 text-gray-500 text-2xl"
                onClick={closeModal}
              >
                &times;
              </button>
              <img
                src={selectedMember.imgSrc}
                alt={selectedMember.name}
                className="rounded-full w-24 h-24 mx-auto mb-4"
              />
              <h3 className="text-md font-medium mb-2">
                {selectedMember.name}
              </h3>
              <p className="text-gray-600 mb-10" style={{ fontSize: "12px" }}>
                {selectedMember.role}
              </p>
              <p className="text-gray-800 mb-4" style={{ fontSize: "15px" }}>
                {selectedMember.description}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col md:flex-row bg-blue-100 p-4 mb-10 md:p-10">
        <div className="flex-1 text-black p-6 md:p-0 md:text-sm md:pr-4">
          You can say “I’ve been a pilot for 20 years” or “I’ve flown commercial
          jets for over two decades” We compel sales for your business using the
          right words. The world rewards sensation before substance. Our words
          present your business as delivering something divine your customers
          can’t get elsewhere; they won’t just pay money, they’ll pay attention…
          you can multiply your business or remain where you are.
        </div>
        <a
          href="https://calendly.com/kalukalu/multiply-my-business?month=2023-09"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 md:mt-0 md:ml-4 block bg-blue-500 hover:bg-red-600 text-white font-bold py-2 px-4 md:py-4 md:px-4 rounded text-center
                   sm:py-3 sm:px-6 sm:text-sm"
          // Adjusted padding and margins for better mobile and larger screen layout
        >
          MULTIPLY MY BUSINESS
        </a>
      </div>
      <Path />
    </>
  );
};

export default EmailOutreach;
