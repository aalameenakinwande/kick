import React, { useState } from "react";

const ContactForm = () => {
  const [formType, setFormType] = useState("general"); // 'general' or 'boardroom'
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleFormTypeChange = (type) => {
    setFormType(type);
    // Reset specific fields when changing type
    setFormData({
      name: "",
      email: "",
      message: "",
      company: "",
      reason: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject =
      formType === "boardroom"
        ? "Boardroom Access Request"
        : "General Inquiry";

  const body =
  formType === "boardroom"
    ? `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ACompany: ${formData.company}%0D%0ARole: ${formData.position}%0D%0AInterest: ${formData.interest}%0D%0AGoals/Request: ${formData.reason}`
    : `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0AMessage: ${formData.message}`;


    const mailtoLink = `mailto:info@kickandcosynergy.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <>
      {/* Form Type Toggle */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => handleFormTypeChange("general")}
          className={`px-4 py-2 rounded-md font-semibold text-sm lg:text-xl ${
            formType === "general"
              ? "bg-[#1d3072] text-white"
              : "bg-white border text-gray-700"
          }`}
        >
          General Inquiry
        </button>
        <button
          onClick={() => handleFormTypeChange("boardroom")}
          className={`px-4 py-2 rounded-md font-semibold text-sm lg:text-xl ${
            formType === "boardroom"
              ? "bg-[#1d3072] text-white"
              : "bg-white border text-gray-700"
          }`}
        >
          Boardroom Access
        </button>
      </div>

      {/* Contact Form */}
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-3xl mb-12 text-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-medium text-gray-700 text-lg xl:text-xl">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 text-sm  lg:text-xl"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-medium text-gray-700 text-lg xl:text-xl">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 text-sm  lg:text-xl"
              placeholder="Your Email"
            />
          </div>

         {formType === "boardroom" ? (
  <>
    <div className="bg-[#f9fafb] border-l-4 border-[#1d3072] p-4 rounded-md mb-4 text-gray-800 text-base">
      <p>
        <strong>For boards, CEOs, and heads of mission:</strong>  
        This form is for requesting 1:1 C-suite advisory, brand strategy workshops, or keynote speaking engagements tailored to executive-level influence.
      </p>
    </div>

    <div>
      <label htmlFor="company" className="block font-medium text-gray-700">
        Company / Organization
      </label>
      <input
        type="text"
        id="company"
        value={formData.company}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 text-sm  lg:text-xl"
        placeholder="e.g. GlobalTech Ltd."
      />
    </div>

    <div>
      <label htmlFor="position" className="block font-medium text-gray-700">
        Your Role / Title
      </label>
      <input
        type="text"
        id="position"
        value={formData.position || ""}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
        placeholder="e.g. CEO, Board Chair, Head of Mission"
      />
    </div>

    <div>
      <label htmlFor="interest" className="block font-medium text-gray-700">
        What are you interested in?
      </label>
      <select
        id="interest"
        value={formData.interest || ""}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
      >
        <option value="" disabled>Select an option</option>
        <option value="C-suite advisory">1:1 C-suite Advisory</option>
        <option value="Brand strategy workshop">Brand Strategy Workshop</option>
        <option value="Keynote speaking">Keynote Speaking</option>
        <option value="Other">Other (please describe below)</option>
      </select>
    </div>

    <div>
      <label htmlFor="reason" className="block font-medium text-gray-700">
        Please describe your goals or request
      </label>
      <textarea
        id="reason"
        value={formData.reason}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
        placeholder="Share any relevant context, goals, or expectations for this engagement."
        rows={4}
      />
    </div>
  </>
) : (
            <div>
              <label
                htmlFor="message"
                className="block font-medium text-gray-700 text-lg xl:text-xl"
              >
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                placeholder="Your Message"
                rows={4}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#1d3072] text-white py-2 px-4 rounded-md hover:bg-[#949a84] hover:text-black hover:scale-105 transition duration-300"
          >
            {formType === "boardroom" ? "Request Access" : "Send Message"}
          </button>
        </form>
      </div>

      {/* Contact Info */}
      <div className="bg-white shadow-md rounded-lg text-black lg:mt-10 p-6 w-full max-w-3xl flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="text-xl lg:text-2xl font-semibold mb-4 md:mb-0">Our email is active</div>
        <div className="text-sm lg:text-lg">
          <p className="mb-2">We’ll respond before you can say Jack Robinson</p>
          <a href="mailto:info@kickandcosynergy.com" className="font-medium underline">
            info@kickandcosynergy.com
          </a>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
