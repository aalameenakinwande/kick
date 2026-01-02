// /components/Blog/LatestBlog.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const LatestBlog = ({ post }) => (
  <motion.article
    className="lg:w-2/3 bg-white rounded-2xl overflow-hidden shadow-lg"
    whileHover={{ scale: 1.02 }}
  >
    <img src={post.image} alt={post.title} className="w-full h-96 object-cover" />
    <div className="p-6">
      <span className="text-sm font-semibold text-[#BD9A35] uppercase">{post.category}</span>
      <h2 className="text-3xl font-bold text-[#181349] mt-2">{post.title}</h2>
      <p className="text-gray-600 mt-3">{post.excerpt}</p>
      <Link
        to={`/insights/${post.slug}`}
        className="mt-4 inline-block text-[#BD9A35] font-semibold hover:underline"
      >
        Read More →
      </Link>
    </div>
  </motion.article>
);

export default LatestBlog;
