import React, { useState } from "react";

const Input = ({ label, name, ...props }) => (
  <div className="space-y-2">
    <label htmlFor={name} className="block text-lg md:text-xl font-semibold text-gray-200">
      {label}
    </label>
    <input
      id={name}
      name={name}
      {...props}
      className="w-full rounded-md border border-gray-600 bg-white/10 text-white placeholder-gray-300 px-6 py-4 text-lg md:text-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
    />
  </div>
);

const Textarea = ({ label, name, ...props }) => (
  <div className="space-y-2">
    <label htmlFor={name} className="block text-lg md:text-xl font-semibold text-gray-200">
      {label}
    </label>
    <textarea
      id={name}
      name={name}
      {...props}
      className="w-full rounded-md border border-gray-600 bg-white/10 text-white placeholder-gray-300 px-6 py-4 resize-none text-lg md:text-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
    />
  </div>
);

const Section = ({ icon, title, children }) => (
  <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6 shadow-sm">
    <h3 className="text-3xl md:text-4xl font-bold flex items-center gap-3 text-white">
      <span className="text-indigo-400">{icon}</span> {title}
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
  </div>
);

export default function KickForm() {
const [formData, setFormData] = useState({
  businessName: "",
  ownerName: "",
  contactNumber: "",
  email: "",
  physicalAddress: "",
  socials: "",
  website: "",
  category: "",
  yearFounded: "",
  staffCount: "",
  brandStory: "",
  uvp: "",
  topProducts: "",
  priceRange: "",
  targetCustomer: "",
  milestones: "",
  awards: "",
  causes: "",
  filmPermission: "",
  interviewConsent: "",
  shootSchedule: "",
  shortTermGoals: "",
  longTermGoals: ""
});  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files : value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("Sending...");

  try {
    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbxVH_kuewhRufD1u-bvodSDNYmx9fzF0FIRZApqkHT3MPbpycHHGj6i1i2pklqxbqRi/exec",
      {
        method: "POST",
        mode: "no-cors",   // IMPORTANT
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    setStatus("Submitted successfully!");
    console.log("Submitted:", formData);

  } catch (error) {
    console.error(error);
    setStatus("Something went wrong. Please try again.");
  }
};

  return (
    <section className="min-h-screen py-36 xl:py-44 px-6 bg-gradient-to-br from-[#0c145b] via-[#4b5563] to-[#1e3a8a] text-white font-playfair">
      <div className="max-w-5xl mx-auto space-y-14">
        <h1 className="text-2xl md:text-5xl font-extrabold text-center mb-4">
What's your story?    </h1>

        <form onSubmit={handleSubmit} className="space-y-12">
          <Section title="Basic Information">
            <Input label="Business Name" name="businessName" onChange={handleChange} />
            <Input label="Owner Name(s)" name="ownerName" onChange={handleChange} />
            <Input label="Contact Number" name="contactNumber" onChange={handleChange} />
            <Input label="Email Address" name="email" type="email" onChange={handleChange} />
            <Input label="Physical Address (Abuja or elsewhere)" name="physicalAddress" onChange={handleChange} />
            <Input label="Social media handles (IG, FB, X, LinkedIn, TikTok)" name="socials" onChange={handleChange} />
            <Input label="Website URL" name="website" onChange={handleChange} />
          </Section>

          <Section title="Business Profile">
            <div className="space-y-2">
              <label htmlFor="category" className="block text-lg md:text-xl font-semibold text-gray-200">
                Business Category
              </label>
              <select
                name="category"
                onChange={handleChange}
                className="w-full border border-gray-600 rounded-md bg-white text-black px-6 py-4 text-lg md:text-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">Select a category</option>
                <option value="Fashion">Fashion</option>
                <option value="Technology">Technology</option>
                <option value="Food & Beverage">Food & Beverage</option>
                <option value="Health & Wellness">Health & Wellness</option>
                <option value="Education">Education</option>
                <option value="Service-Based">Service-Based</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Creative/Media">Creative/Media</option>
                <option value="Consulting">Consulting</option>
                <option value="Logistics">Logistics</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Finance">Finance</option>
                <option value="Hospitality">Hospitality</option>
                <option value="Events & Entertainment">Events & Entertainment</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <Input label="Year Founded" name="yearFounded" onChange={handleChange} />
            <Input label="Number of staff" name="staffCount" onChange={handleChange} />
            <Textarea label="Short brand story (founding inspiration, mission...)" name="brandStory" onChange={handleChange} />
            <Textarea label="Unique Value Proposition" name="uvp" onChange={handleChange} />
          </Section>

          <Section title="Offer & Products">
            <Textarea label="Top 3 Products or Services" name="topProducts" onChange={handleChange} />
            <Input label="Price Range" name="priceRange" onChange={handleChange} />
            <Textarea label="Target Customer Profile" name="targetCustomer" onChange={handleChange} />
          </Section>

          <Section title="Growth & Impact Highlights">
            <Textarea label="Key milestones achieved" name="milestones" onChange={handleChange} />
            <Input label="Awards/Recognition" name="awards" onChange={handleChange} />
            <Input label="Causes or Communities Supported" name="causes" onChange={handleChange} />
          </Section>

          <Section title="Media Assets">
            <Input label="Business Logo" name="logo" type="file" onChange={handleChange} />
            <Input label="Brand photos/videos (products, team, space)" name="media" type="file" multiple onChange={handleChange} />
            <Input label="Press Features (if any)" name="press" onChange={handleChange} />
          </Section>

          <Section title="Editorial & Access Permissions">
            <div className="space-y-2">
              <label className="block text-lg md:text-xl font-semibold text-gray-200">
                Permission to film inside business
              </label>
              <select name="filmPermission" onChange={handleChange} className="w-full border rounded-md px-6 py-4 text-black text-lg md:text-xl">
                <option value="">Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-lg md:text-xl font-semibold text-gray-200">
                Interview Consent
              </label>
              <select name="interviewConsent" onChange={handleChange} className="w-full border rounded-md px-6 py-4 text-black text-lg md:text-xl">
                <option value="">Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <Input label="Preferred shoot dates & time windows" name="shootSchedule" onChange={handleChange} />
          </Section>

          <Section title="Future Goals (optional but powerful for story angle)">
            <Textarea label="Short-term Goals (6–12 months)" name="shortTermGoals" onChange={handleChange} />
            <Textarea label="Long-term Goals (3–5 years)" name="longTermGoals" onChange={handleChange} />
          </Section>

          <div className="text-center pt-8">
            <button
              type="submit"
              className="text-xl md:text-2xl bg-[#1d3072] text-white px-6 py-4 rounded-md transition duration-300 will-change-transform hover:bg-[#949a84] hover:text-black hover:scale-105"
            >
              Submit Form
            </button>
            {status && <p className="mt-4 text-lg text-green-300">{status}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
