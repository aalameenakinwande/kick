import React, { useState } from "react";
import Ralph from "../../Images/testimonialpics/Ralph.webp";
import Susan from "../../Images/testimonialpics/susan.webp";
import Christina from "../../Images/testimonialpics/chritiana.webp";
import Travis from "../../Images/testimonialpics/travis.webp";
import Ag from "../../Images/testimonialpics/ag.webp";
import Rebecca from "../../Images/testimonialpics/rebecca.webp";
import Donnie from "../../Images/testimonialpics/donnie.webp";
import Eze from "../../Images/testimonialpics/eze.webp";
import Megan from "../../Images/testimonialpics/megan.webp";
import David from "../../Images/testimonialpics/david.webp";
import Solaru from "../../Images/testimonialpics/solaru.webp";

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
        Greater Tampa Bay Area.      </>
    ),
    imgSrc: Susan,
    description: "I believe, like being a composer, it is a gift to come up with a piece of writing that can move people to action- Only some people have this gift. I believe you are one of those people. For those who are not great at writing, Kick&co services are the answer to their problem. Oftentimes, telling our stories can be difficult. We want to put ourselves in the best light. We are a little too close to our own pain and pride to tell it in a way that is interesting to others. Having someone write it for us, great storytellers like the team here is a boon..",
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
    description: "Ghostwriting is a skill. To catch the thoughts and voice of another person and put it into your words is a skill, not many people do well, but you are super talented, so I can see why you are successful. I think this is a wonderful service. So many people have great ideas and stories to tell, but they don't have the words. They don't understand the craft. In those many, many cases, this team can help them get a story told. I know I will recommend you! If creativity is not your thing and words are not your best asset, check out Kick’s services. They're great at what they do",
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
    description: "I want to send a big appreciation to Kick&co, I never thought I'd write a book until last year considering I didn't even like reading until last year. Your help, expertise, and openness to work with me is greatly appreciated.",
  },
  {
    name: "Ag Goldsmith",
    role: (
      <>
        Finance Director, Hendrick Toyota Scion,
        <br />
        Charleston, South Carolina, United States.
      </>
    ),
    imgSrc: Ag,
    description: "This is a great team! Very intellectual, and efficient, and serves as great accountability partners for projects you work on.",
  },
  {
    name: "Rebecca Jenkins",
    role: (
      <>
        Founder at RJEN,
        <br />
        Bristol, United Kingdom.
      </>
    ),
    imgSrc: Rebecca,
    description:
      "Kick, you walk the talk. Your range of services to help budding authors share their message with a wider audience is vital in a world of fake news, turmoil, and constant change. I always learn and am inspired when exploring the experiences of others who have faced challenges. It lifts both spirits and potential.",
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
    description: "This team is an awesome team. Truly awesome. That word is overused, but you truly fill that word with meaning. It is truly an honor to read your work.",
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
    description: "I love seeing a band of young people come together to create something and you have created something truly remarkable here; I happily recommend your services to people",
  },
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
    description: "Love the direction you went with the narrative, fantastic writing. Gosh, I can just imagine the types of people who would benefit from YOU telling their story, you’re creating artwork with words– fantastic. Keep up the good work.",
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
    description: "Your experience of ghostwriting is a great example of turning ideas into profitable ventures. It's all about adding value and creating win-win partnerships. Providing this valuable service has been your key to success. Well done!",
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
    description: "Contextualization and personalization are what AI is lacking right now. There will always be a need for great writers like Kick’s.",
  },
];

const Testimonials = () => {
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
    <div className="container mx-auto p-6 max-w-7xl py-16">
  <h2 className="text-3xl font-extrabold text-gray-900 mb-20 text-center">
    Great People Blow Our Trumpet
  </h2>
  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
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
            <span className="text-white text-md font-bold">READ MORE</span>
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
        <h3 className="text-md font-medium mb-2">{selectedMember.name}</h3>
        <p className="text-gray-600 mb-10" style={{ fontSize: '12px' }}>{selectedMember.role}</p>
        <p className="text-gray-800 mb-4" style={{ fontSize: '15px' }}>{selectedMember.description}</p>
      </div>
    </div>
  )}
</div>

  );
};

export default Testimonials;
