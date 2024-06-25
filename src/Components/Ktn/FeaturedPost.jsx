import React from "react";
import FeaturedPostConts from "./FeaturedPostConts"; // Import the featuredPost object
import "./FeaturedPost.css"; // Import the CSS file for styling

const FeaturedPost = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <a href="/ktn/afroprenuership/debunking-myths">
        <img
          src={FeaturedPostConts.image}
          alt={FeaturedPostConts.title}
          className="w-full h-auto object-cover featured-image"
        />
        <div className="p-6">
          <h2 className="text-3xl font-bold mb-2 hover:underline">
            {FeaturedPostConts.title}
          </h2>
          <p className="text-gray-600 mb-4">
            {FeaturedPostConts.author} - {FeaturedPostConts.date}
          </p>
          <p>{FeaturedPostConts.description}</p>
        </div>
      </a>
    </div>
  );
};

export default FeaturedPost;
