// /components/Blog/CategoryFilter.jsx
import React from "react";

const CategoryFilter = ({ categories, activeCategory, setActiveCategory }) => (
  <div className="flex flex-wrap justify-center gap-4 mb-8">
    {categories.map((category) => (
      <button
        key={category}
        onClick={() => setActiveCategory(category)}
        className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
          activeCategory === category
            ? "bg-[#181349] text-white"
            : "bg-gray-100 text-gray-800 hover:bg-[#BD9A35] hover:text-white"
        }`}
      >
        {category}
      </button>
    ))}
  </div>
);

export default CategoryFilter;
