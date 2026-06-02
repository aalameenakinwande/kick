import React, { useState } from "react";
import { FaYoutube } from "react-icons/fa";

import NarrativeEngineering from "../../Images/eventimages/narrative_engineering.webp";
import EventFlyer from "../../Images/eventimages/eventflyer.webp";
import OpenSeason from "../../Images/eventimages/openseason.webp";
import MicUp from "../../Images/eventimages/MicUp.webp";
import KTNGuide from "../../../src/Document/Anchor_Local_Scale_Global.pdf";

const modalCards = [
  {
    type: "download",
    title: "Anchor Local Scale Global",
    description: "Download the Anchor Local Scale Global PDF",
    thumbnail: NarrativeEngineering,
  },
  {
    type: "image",
    title: "Open Season Highlight",
    src: OpenSeason,
    link: "https://www.youtube.com/@kickthenarrative",
  },
  {
    type: "image",
    title: "YSFS Webinar Replay",
    src: EventFlyer,
    link: "https://www.youtube.com/@kickthenarrative",
  },

    {
    type: "image",
    title: "The Economy Is Breaking You, Punch Back",
    src: NarrativeEngineering,
    link: "https://youtu.be/PhPEjD-UOGA?si=rRtXhvymuuvAbadw",
  },
];

const KtnCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDownloadForm, setShowDownloadForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [downloadData, setDownloadData] = useState({ name: "", email: "" });

  return (
    <section className="bg-black text-white py-10 lg:py-20 px-5 sm:px-10">
      <h2 className="text-2xl sm:text-3xl md:text-4xl text-center font-extrabold mb-10 sm:mb-16">
        Community Resources
      </h2>

      <div className="max-w-[1400px] mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-y-16 lg:gap-y-32 gap-x-8">
        {/* TEXT BLOCK */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-8 sm:mb-14">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <p className="text-xs sm:text-sm lg:text-lg uppercase tracking-[0.85em] text-white/70">
              upcoming
            </p>
          </div>

          <h2 className="text-[clamp(2rem,4vw,3.6rem)] leading-[1.1] font-light tracking-tight">

            Sign up for open mic Saturday 
       <br />with Dozie Kalu here
          </h2>

          {/* <p className="mt-6 sm:mt-10 text-sm sm:text-base text-white/60">
            I’ll be addressing topics raised by KTN Community Members on #N.Eng
          </p> */}

          {/* <div className="hidden lg:flex gap-4 mt-10">
            <a
              href="https://www.youtube.com/@kickthenarrative"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/20 hover:border-white transition px-6 py-3 rounded-full text-xs uppercase tracking-widest"
            >
              <FaYoutube size={16} color="#FF0000" />
              YouTube
            </a>
          </div> */}
        </div>

        {/* IMAGE BLOCK */}
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="relative w-full">
            {/* <a
              href="https://www.youtube.com/@kickthenarrative"
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden"
            >
              <img
                src={MicUp}
                alt="KTN Weekly"
                className="w-full max-h-[420px] lg:max-h-[620px] object-contain transition-transform duration-300 hover:scale-105"
              />
            </a> */}

            <div className="relative w-full h-[650px] flex items-center justify-center overflow-hidden">
  {/* Blurred background */}
  <img
    src={MicUp}
    alt=""
    className="absolute w-full h-full object-cover blur-2xl opacity-30 scale-110"
  />

  {/* Main image */}
  <img
    src={MicUp}
    alt="KTN Weekly"
    className="relative w-[260px] md:w-[320px] lg:w-[380px] object-contain"
  />
</div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="absolute -bottom-10 right-0 text-xs uppercase tracking-widest border-b border-white/40 pb-1 hover:opacity-60"
            >
              KTN ARCHIVES
            </button>
          </div>
        </div>

        {/* JOIN COMMUNITY FORM */}
        <div className="col-span-12 lg:col-span-4 lg:col-start-2">
          <form
            action="https://app.convertkit.com/forms/7263348/subscriptions"
            method="post"
            target="_blank"
            onSubmit={() => setLoading(true)}
            className="space-y-8"
          >
            <input
              type="text"
              name="first_name"
              placeholder="First name"
              required
              className="w-full bg-transparent border-b border-white/30 py-2 text-sm placeholder-white/40 focus:outline-none focus:border-white"
            />

            <input
              type="email"
              name="email_address"
              placeholder="Email address"
              required
              className="w-full bg-transparent border-b border-white/30 py-2 text-sm placeholder-white/40 focus:outline-none focus:border-white"
            />

            <button
              disabled={loading}
              className="pt-6 text-xs uppercase tracking-[0.25em] hover:opacity-60 disabled:opacity-40"
            >
              {loading ? "Joining…" : "Join Saturday’s Open Mic"}
            </button>
          </form>
        </div>
      </div>

      {/* ARCHIVE MODAL */}
   {/* ARCHIVE MODAL */}
{isModalOpen && (
  <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm overflow-y-auto px-4 sm:px-6">
    <button
      onClick={() => setIsModalOpen(false)}
      className="fixed top-6 right-6 text-white text-4xl hover:opacity-60 z-50"
    >
      ×
    </button>

    <div className="max-w-[1400px] mx-auto py-24">
      <h3 className="text-center text-2xl sm:text-3xl font-light mb-12 tracking-wide">
        KTN Archives
      </h3>

      {/* Responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        {modalCards.map((card, i) => (
          <div
            key={i}
            className="border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-white/30 transition bg-black/80"
          >
            {card.type === "download" && (
              <>
                <div className="overflow-hidden rounded-xl mb-4 sm:mb-6 bg-white/5">
                  <img
                    src={card.thumbnail}
                    alt={card.title}
                    className="w-full h-64 sm:h-80 object-contain"
                  />
                </div>

                <h4 className="text-lg font-medium mb-2">{card.title}</h4>
                <p className="text-sm text-white/50 mb-4">{card.description}</p>

                <button
                  onClick={() => setShowDownloadForm(true)}
                  className="text-xs uppercase tracking-widest border-b border-white pb-1 hover:opacity-60"
                >
                  Download
                </button>
              </>
            )}

            {card.type === "image" && (
              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="overflow-hidden rounded-xl mb-4 sm:mb-6 bg-white/5">
                  <img
                    src={card.src}
                    alt={card.title}
                    className="w-full h-64 sm:h-80 object-contain"
                  />
                </div>
                <h4 className="text-lg font-medium">{card.title}</h4>
                <p className="text-xs uppercase tracking-widest text-white/40 mt-1">
                  Watch on YouTube
                </p>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
)}


      {/* DOWNLOAD FORM MODAL */}
      {showDownloadForm && (
        <div className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center px-6">
          <div className="w-full max-w-md border border-white/20 rounded-2xl p-8 relative">
            <button
              onClick={() => setShowDownloadForm(false)}
              className="absolute top-4 right-4 text-2xl hover:opacity-60"
            >
              ×
            </button>

            <h3 className="text-xl font-light mb-6">
              Get Anchor Local Scale Global
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                // 1️⃣ Submit to ConvertKit in new tab
                const form = document.createElement("form");
                form.action =
                  "https://app.convertkit.com/forms/7263348/subscriptions";
                form.method = "POST";
                form.target = "_blank";

                const nameInput = document.createElement("input");
                nameInput.name = "first_name";
                nameInput.value = downloadData.name;
                form.appendChild(nameInput);

                const emailInput = document.createElement("input");
                emailInput.name = "email_address";
                emailInput.value = downloadData.email;
                form.appendChild(emailInput);

                document.body.appendChild(form);
                form.submit();
                document.body.removeChild(form);

                // 2️⃣ Trigger PDF download
                const link = document.createElement("a");
                link.href = KTNGuide;
                link.download = "Anchor_Local_Scale_Global.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Reset form
                setDownloadData({ name: "", email: "" });
                setShowDownloadForm(false);
              }}
              className="space-y-6"
            >
              <input
                type="text"
                placeholder="Your name"
                required
                value={downloadData.name}
                onChange={(e) =>
                  setDownloadData({ ...downloadData, name: e.target.value })
                }
                className="w-full bg-transparent border-b border-white/30 py-2"
              />

              <input
                type="email"
                placeholder="Your email"
                required
                value={downloadData.email}
                onChange={(e) =>
                  setDownloadData({ ...downloadData, email: e.target.value })
                }
                className="w-full bg-transparent border-b border-white/30 py-2"
              />

              <button
                type="submit"
                className="pt-4 text-xs uppercase tracking-[0.25em] hover:opacity-60"
              >
                Download PDF
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default KtnCard;
