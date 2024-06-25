import React, { useState, useRef } from "react";

import Image1 from "../../Images/testimonials/1.webp";
import Image2 from "../../Images/testimonials/2.webp";
import Image3 from "../../Images/testimonials/3.webp";
import Image4 from "../../Images/testimonials/4.webp";
import Image5 from "../../Images/testimonials/5.webp";
import Image6 from "../../Images/testimonials/6.webp";
import Image7 from "../../Images/testimonials/7.webp";
import Image8 from "../../Images/testimonials/8.webp";
import Image9 from "../../Images/testimonials/9.webp";
import Image10 from "../../Images/testimonials/10.webp";

import Icon1 from "../../Images/parthners/ccl.jpg";
import Icon2 from "../../Images/parthners/wealthywomen.webp";
import Icon3 from "../../Images/parthners/largo.png";
import Icon4 from "../../Images/parthners/rjen_logo.jpg";
import Icon5 from "../../Images/parthners/dewtech.svg";
import Icon6 from "../../Images/parthners/empireconcepts.svg";
import Icon7 from "../../Images/parthners/humanlife.webp";
import Icon8 from "../../Images/parthners/kamwe.jpg";

const OurWork = () => {
  const [category, setCategory] = useState("brand");
  const cardRefs = useRef([]);

  const brandLogos = [
    { id: 1, imageUrl: Icon1, url: "https://chancellorcenterforlaw.ca/" },
    { id: 2, imageUrl: Icon2, url: "https://wealthywisewoman.com/" },
    { id: 3, imageUrl: Icon3, url: "https://largofinancialservices.com/" },
    { id: 4, imageUrl: Icon4, url: "https://rjen.co.uk/" },
    { id: 5, imageUrl: Icon5, url: "/" },
    { id: 6, imageUrl: Icon6, url: "/" },
    { id: 7, imageUrl: Icon7, url: "https://humanlifeexpectancy.com/" },
    { id: 8, imageUrl: Icon8, url: "https://kamwe.tech/" },
  ];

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
    <div className=" max-w-4xl mx-auto p-4 mb-10">
      <h2 className="text-3xl font-bold mb-4 text-center mt-10">Our Work</h2>
      <hr className="my-10 border-t-2 border-[#14143a] w-1/4 mx-auto" />

      <div className="flex justify-center mb-10 font-bold text-md">
        <button
          className={`mr-4 px-4 py-2 ${
            category === "brand"
              ? "text-blue-300"
              : "text-gray-800 hover:text-blue-300"
          }`}
          onClick={() => setCategory("brand")}
        >
          ASSOCIATES
        </button>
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
        {category === "brand" &&
          brandLogos.map((logo, index) => (
            <div
              key={logo.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="bg-white border p-4 text-center"
            >
              <a href={logo.url} target="_blank" rel="noopener noreferrer">
                <img
                  src={logo.imageUrl}
                  alt="Partner Logo"
                  className="mx-auto mb-2 max-w-full h-auto"
                />
              </a>
            </div>
          ))}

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
  );
};

export default OurWork;
