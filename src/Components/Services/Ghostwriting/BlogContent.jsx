import React, { useEffect, useState, useRef } from "react";
import GhostwritingImage from "../../../Images/pages/ghostImage.webp";
import Ralph from "../../../Images/testimonialpics/Ralph.webp";
import Susan from "../../../Images/testimonialpics/susan.webp";
import Christina from "../../../Images/testimonialpics/chritiana.webp";
import Travis from "../../../Images/testimonialpics/travis.webp";
import Eze from "../../../Images/testimonialpics/eze.webp";
import David from "../../../Images/testimonialpics/david.webp";
import Image1 from "../../../Images/testimonials/1.webp";
import Image2 from "../../../Images/testimonials/2.webp";
import Image3 from "../../../Images/testimonials/3.webp";
import Image4 from "../../../Images/testimonials/4.webp";
import Image5 from "../../../Images/testimonials/5.webp";
import Image6 from "../../../Images/testimonials/6.webp";
import Image7 from "../../../Images/testimonials/7.webp";
import Image8 from "../../../Images/testimonials/8.webp";
import Image9 from "../../../Images/testimonials/9.webp";
import Image10 from "../../../Images/testimonials/10.webp";
import Path from "../../Home/Path";

const teamMembers = [
  {
    name: "Ralph Danna P. A.",
    role: (
      <>
        Owner of Dannasales,
        <br />
        Spring Hill, Florida, United States.
      </>
    ),
    imgSrc: Ralph,
    description:
      "Kick&co creations are not mere narratives; they are exquisite tapestries of emotion and insight. Delve into their world for unmatched ghostwriting and marketing mastery. Beyond mere words, you'll be immersed in stories ignited by fervor and woven with depth. For those who demand extraordinary content and want to forge heartfelt connections with their audience, Kick&co is the pinnacle of artful expression.",
  },
  {
    name: "Susan Ritter",
    role: (
      <>
        Founder, Wealthy Wise Woman,
        <br />
        Greater Tampa Bay Area.{" "}
      </>
    ),
    imgSrc: Susan,
    description:
      "I believe, like being a composer, it is a gift to come up with a piece of writing that can move people to action- Only some people have this gift. I believe you are one of those people. For those who are not great at writing, Kick&co services are the answer to their problem. Oftentimes, telling our stories can be difficult. We want to put ourselves in the best light. We are a little too close to our own pain and pride to tell it in a way that is interesting to others. Having someone write it for us, great storytellers like the team here is a boon..",
  },
  {
    name: "Christina Beauchemin",
    role: (
      <>
        Author, Speaker, Educator, Let My Legacy Be Love, LLC,
        <br />
        Malden Bridge, New York, United States.
      </>
    ),
    imgSrc: Christina,
    description:
      "Ghostwriting is a skill. To catch the thoughts and voice of another person and put it into your words is a skill, not many people do well, but you are super talented, so I can see why you are successful. I think this is a wonderful service. So many people have great ideas and stories to tell, but they don't have the words. They don't understand the craft. In those many, many cases, this team can help them get a story told. I know I will recommend you! If creativity is not your thing and words are not your best asset, check out Kick’s services. They're great at what they do",
  },
  {
    name: "Travis Robbins",
    role: (
      <>
        Adventurer/Walker, The Connection Odyssey,
        <br />
        Watertown, South Dakota, United States.
      </>
    ),
    imgSrc: Travis,
    description:
      "I want to send a big appreciation to Kick&co, I never thought I'd write a book until last year considering I didn't even like reading until last year. Your help, expertise, and openness to work with me is greatly appreciated.",
  },
  {
    name: "Douglas Eze, CFF",
    role: (
      <>
        Founder & CEO, Largo Financial Services LLC,
        <br />
        Washington DC-Baltimore Area, United States.
      </>
    ),
    imgSrc: Eze,
    description:
      "I love seeing a band of young people come together to create something and you have created something truly remarkable here; I happily recommend your services to people",
  },
  {
    name: "David D. Doerrier",
    role: (
      <>
        Presentation Empowerment Coach David D. Doerrier, LLC,
        <br />
        Atlanta Metropolitan Area, United States.
      </>
    ),
    imgSrc: David,
    description:
      "Your experience of ghostwriting is a great example of turning ideas into profitable ventures. It's all about adding value and creating win-win partnerships. Providing this valuable service has been your key to success. Well done!",
  },
];

const BlogContent = () => {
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

  const [category, setCategory] = useState("books");
  const cardRefs = useRef([]);

  const books = [
    { id: 1, imageUrl: Image1 },
    { id: 2, imageUrl: Image2 },
    { id: 3, imageUrl: Image3 },
    { id: 4, imageUrl: Image4 },
    { id: 5, imageUrl: Image5 },
    { id: 6, imageUrl: Image6 },
    { id: 7, imageUrl: Image7 },
    { id: 8, imageUrl: Image8 },
    { id: 9, imageUrl: Image9 },
    { id: 10, imageUrl: Image10 },
  ];

  return (
    <>
      <div
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${GhostwritingImage})` }}
      >
        <div className="relative bg-gray-900 bg-opacity-75 py-44 mt-10 md:py-60 md:mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center ${loaded ? "slide-in" : ""}`}>
              <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                Everyone has a book in them. Short of words? Speak with a 6ft2”
                ghostwriter!
              </h1>
              <p className="mt-10 text-xl text-gray-300">
                Blog posts increase traffic to your site and help your SEO
                rankings with backlinks. Let’s create industry-specific content
                that cements your authority and keeps your website visitors
                engaged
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
                <a
                  href="/contact-us"
                  className="inline-block bg-[#14143a] hover:bg-indigo-600 text-white py-4 px-3 rounded-lg text-sm font-semibold ml-4 transition duration-300"
                >
                  Share your rough ideas
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" max-w-4xl mx-auto p-4 mb-10">
        <h2 className="text-3xl font-bold mb-4 text-center mt-10">Our Work</h2>
        <hr className="my-10 border-t-2 border-[#14143a] w-1/4 mx-auto" />

        <div className="flex justify-center mb-10 font-bold text-md">
          <button
            className={`px-4 py-2 ${
              category === "books"
                ? "text-blue-300"
                : "text-gray-800 hover:text-blue-300"
            }`}
            onClick={() => setCategory("books")}
          >
            BOOKS
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {category === "books" &&
            books.map((book, index) => (
              <div
                key={book.id}
                ref={(el) => (cardRefs.current[index] = el)}
                className="text-center"
              >
                <img
                  src={book.imageUrl}
                  alt="Book Cover"
                  className="mx-auto mb-2 max-w-full h-auto"
                />
              </div>
            ))}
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
          Your experience in life answers someone’s search for answers- that’s
          great content! We listen to digest your story, then package and
          present it in the best form to achieve a purpose. You can grow your
          authority in your industry, turn your experiences into passive income,
          curate your legacy, impact people’s lives, or do nothing…
        </div>
        <a
          href="https://calendly.com/kalukalu/30min?month=2023-09"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 md:mt-0 md:ml-4 block bg-blue-500 hover:bg-red-600 text-white font-bold py-2 px-4 md:py-4 md:px-4 rounded text-center
                   sm:py-3 sm:px-6 sm:text-sm"
          // Adjusted padding and margins for better mobile and larger screen layout
        >
          BOOK A DISCOVERY CALL
        </a>
      </div>
      <Path />
    </>
  );
};

export default BlogContent;
