import React from "react";
import ContactForm from "./ContactForm";
import ContactFaq from "./ContactFaq";

const ContactPage = () => {
  return (
    <div className="bg-gray-200 min-h-screen font-playfair">
      {/* Inner container (centered content) */}
      <div className="flex flex-col max-w-7xl mx-auto items-center px-4 pt-32 md:pt-44">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <h1 className="text-2xl md:text-5xl font-bold text-gray-800 mb-4">
            Contact Us
          </h1>
          {/* <p className="text-xl">
            Have a question, message or want to engage Kick & Co? Complete the
            form below, someone from our team will be in touch with you shortly.
          </p> */}
        </div>

        <ContactForm />
      </div>
      <ContactFaq />
    </div>
  );
};

export default ContactPage;
