// /components/Blog/BlogCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const BlogCard = ({ post }) => (
  <motion.article
    whileHover={{ scale: 1.03 }}
    className="bg-white shadow-lg rounded-2xl overflow-hidden transition-all"
  >
    <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
    <div className="p-5">
      <span className="text-sm font-semibold text-[#BD9A35] uppercase">{post.category}</span>
      <h3 className="text-xl font-bold text-[#181349] mt-2">{post.title}</h3>
      <p className="text-gray-600 mt-2 text-sm">{post.excerpt}</p>
      <div className="mt-4">
        <Link
          to={`/insights/${post.slug}`}
          className="text-[#BD9A35] font-semibold hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  </motion.article>
);

export default BlogCard;
