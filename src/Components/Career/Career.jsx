import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import Team from "../../Images/Evolved/team_leads.webp";
import KickLogo from "../../Images/KickLogo/kick-removebg-preview.png";
import axios from "axios";

const Career = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const jobs = [
    {
      title: "N8n Workflow Automations Engineer",
      description:
        "Design, build, and maintain robust automation workflows that integrate APIs, apps, and data sources. Strong N8n experience required.",
      link: "https://ng.indeed.com/job/n8n-workflow-automation-engineer-c53d005ef3c6f146",
      filled: true,
    },
    {
      title: "Virtual Assistant",
      description:
        "Join the engine room powering KTN and client brands under Kick & Co. Super-organized, ambitious candidates across Nigeria.",
      link: "https://ng.indeed.com/job/virtual-assistant-e9523f2c9e8a58a1",
      filled: true,
    },
    {
      title: "SEO Specialist",
      description:
        "Audit, optimize, and rank pages using data-driven strategies. Show us results, not your CV.",
      link: "https://ng.indeed.com/job/seo-specialist-fbbb2ebba20609da",
      filled: true,
    },
    {
      title: "Long-form Video Editor",
      description:
        "Help shape narratives for Kick the Narrative (KTN) and client brands. Bring creativity and storytelling to life.",
      link: "https://ng.indeed.com/job/long-edit-video-editor-a08b6640e5dfe403",
      filled: true,
    },
    {
      title: "Partnership Development Lead",
      description:
        "Build, pitch, and close high-value partnerships. Show us proof of sales performance.",
      link: "https://ng.indeed.com/job/partnership-development-lead-3408878307fd6eb4",
      filled: true,
    },
    {
      title: "Social Media Manager",
      description:
        "Oversee social media lifecycle, lead a team of editors and designers. Strategy meets creativity.",
      link: "#",
      filled: true,
    },
    {
      title: "Content Writer",
      description:
        "Craft powerful narratives for newsletters, campaigns, books, and more. Write with impact.",
      link: "#",
      filled: true,
    },
  ];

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
          email: email,
          first_name: name,
        }
      );

      if (response.data.subscription) {
        alert("You have successfully subscribed!");
      } else {
        alert("Subscription failed. Please try again.");
      }
    } catch (error) {
      alert("Error occurred. Please try again later.");
    }
  };

  return (
    <>
      {/* Intro Section */}
    <section
  className="relative text-white py-24 px-4 sm:px-8 font-playfair w-full overflow-hidden"
  style={{
    background: "linear-gradient(135deg, #0c145b, #737373, #002772)",
  }}
>
  {/* <h1 className="absolute top-32 sm:top-40 lg:top-48 left-1/2 transform -translate-x-1/2 text-4xl sm:text-4xl md:text-5xl xl:text-7xl font-bold tracking-wide uppercase text-gray-300 text-center">
    CAREERS
  </h1> */}

  {/* Who We Are */}
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:gap-16 mt-10 lg:mt-20" data-aos="fade-up">
    <img
      src={KickLogo}
      alt="Kick Logo"
      className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-1/2"
      data-aos="fade-right"
    />
    <div className="lg:w-1/2 mt-6 text-center lg:text-left space-y-6" data-aos="fade-left">
      <h2 className="text-2xl sm:text-3xl xl:text-5xl font-semibold border-b border-white pb-3">
        Who We Are
      </h2>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        We’re a group of thinkers, builders, and storytellers who believe business can shape culture.
      </p>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        At Kick & Co, we help leaders leave a mark that outlasts them.
        We love big ideas, smart systems, and brave people who want to move the world forward.
      </p>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        We believe your story is your biggest asset, and we know how to make it work for you.
        Our team thrives on clarity, creativity, and getting real results that matter.
      </p>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        We’re not here for vanity metrics; we’re here for deep impact and real growth.
        If you care about doing meaningful work with good people, you’ll fit right in.
      </p>
    </div>
  </div>

  {/* Grow With Us */}
  <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16 mt-16 lg:mt-32" data-aos="fade-up">
    <div className="lg:w-1/2 text-center lg:text-left space-y-6" data-aos="fade-right">
      <h2 className="text-2xl sm:text-3xl xl:text-5xl font-semibold border-b border-white pb-3">
        Grow With Us
      </h2>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        We’re obsessed with growth — yours, ours, and our clients’.
        Here, you’ll get the freedom to experiment, learn, and take bold swings.
      </p>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        You’ll work on projects that challenge you and make you proud to talk about at dinner.
        We want you to bring your whole self — your ideas, your weirdness, your ambition.
      </p>
      <p className="text-base sm:text-lg xl:text-2xl leading-relaxed">
        Expect to be pushed, supported, and celebrated as you level up in ways you didn’t think possible.
        You’ll join a team that genuinely roots for each other and wins together.
        If you’re ready to grow in every direction, we’d love to grow with you.
      </p>
    </div>

    <img
      src={Team}
      alt="Team"
      className="w-full max-w-none lg:w-[55%] xl:w-[50%]"
      data-aos="fade-left"
    />
  </div>

  {/* Quote Section */}
  <div className="flex items-center justify-center mt-24 px-4">
  <div
    className="font-kalu text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-semibold text-center max-w-4xl tracking-wide text-gray-300 leading-relaxed"
    data-aos="zoom-in"
  >
    Attitude is more important than talent here.
    <br />
    <span className="font-bold mt-4 block text-lg sm:text-xl lg:text-2xl xl:text-3xl">
      – Kalu Kalu
    </span>
  </div>
</div>

</section>


      {/* Job Listings Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12" data-aos="fade-up">
        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-gray-900 uppercase opacity-10 text-center">
          WORK WITH US
        </h1>

        <div className="mt-10">
  {/* <h2 className="text-xl xl:text-3xl font-semibold mb-4">Opportunities</h2> */}

  {/* Desktop Table */}
 <div className="hidden md:block">
  <div className="w-full overflow-x-auto">
    <table className="min-w-[900px] w-full table-auto border border-gray-300 rounded-md text-sm">
      <thead className="bg-[#1d3072] text-white text-base">
        <tr>
          <th className="px-6 py-4 text-left">Title</th>
          <th className="px-6 py-4 text-left">Description</th>
          <th className="px-6 py-4 text-left">Status</th>
          <th className="px-6 py-4 text-left">Action</th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((job, index) => (
          <tr
            key={index}
            className={`border-t border-gray-200 ${
              job.filled ? "opacity-50" : "hover:bg-gray-50"
            }`}
          >
            <td className="px-6 py-4 font-medium text-base lg:text-lg">{job.title}</td>
            <td className="px-6 py-4 text-sm lg:text-base">{job.description}</td>
            <td className="px-6 py-4">
              {job.filled ? (
                <span className="text-red-500 font-semibold text-lg">Filled</span>
              ) : (
                <span className="text-green-600 font-semibold text-lg">Open</span>
              )}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              {!job.filled ? (
                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#1d3072] text-white text-lg px-5 py-4 rounded hover:bg-[#949a84] hover:text-black transition"
                >
                  Apply Now
                </a>
              ) : (
                <span className="italic text-gray-400">—</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


  {/* Mobile Cards */}
  <div className="block md:hidden space-y-6">
    {jobs.map((job, index) => (
      <div
        key={index}
        className={`border border-gray-300 rounded-lg p-4 shadow-sm ${
          job.filled ? "opacity-50" : ""
        }`}
      >
        <h3 className="text-lg font-semibold">{job.title}</h3>
        <p className="text-sm mt-2">{job.description}</p>
        <p className="mt-2 text-sm font-medium">
          Status:{" "}
          <span
            className={
              job.filled ? "text-red-500" : "text-green-600"
            }
          >
            {job.filled ? "Filled" : "Open"}
          </span>
        </p>
        <div className="mt-4">
          {!job.filled ? (
            <a
              href={job.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#1d3072] text-white text-sm px-4 py-2 rounded hover:bg-[#949a84] hover:text-black transition"
            >
              Apply Now
            </a>
          ) : (
            <span className="italic text-gray-400">Position Filled</span>
          )}
        </div>
      </div>
    ))}
  </div>
</div>


        {/* Newsletter */}
       <div className="flex flex-col items-center px-4 mt-24">
  <p className="text-base sm:text-lg md:text-xl text-center max-w-2xl mb-6 leading-relaxed">
    You can subscribe to our newsletter. We typically announce job listings there.
  </p>

  <form
    className="flex flex-col space-y-4 w-full max-w-md"
    onSubmit={handleSubmit}
  >
    <input
      type="text"
      name="name"
      placeholder="Enter your name"
      className="border border-gray-300 px-4 py-3 rounded-md text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />
    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      className="border border-gray-300 px-4 py-3 rounded-md text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />
    <button
      type="submit"
      className="bg-[#1d3072] text-white text-base sm:text-lg py-3 rounded-md hover:bg-[#949a84] hover:text-black hover:scale-105 transition duration-300 font-semibold"
    >
      Subscribe
    </button>
  </form>
</div>

      </div>
    </>
  );
};

export default Career;
