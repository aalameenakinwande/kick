// /components/Blog/BlogHeader.jsx
import React from "react";

const BlogHeader = ({ post }) => (
  <header className="mb-8">
    <span className="text-sm font-semibold text-[#BD9A35] uppercase">{post.category}</span>
    <h1 className="text-4xl md:text-5xl font-bold text-[#181349] mt-2">{post.title}</h1>
    <p className="text-gray-500 text-sm mt-1">
      By {post.author} | {post.date}
    </p>
    <img
      src={post.image}
      alt={post.title}
      className="w-full h-96 object-cover rounded-2xl mt-6"
    />
  </header>
);

export default BlogHeader;
