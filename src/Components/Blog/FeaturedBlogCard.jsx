// /components/Blog/FeaturedBlogCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const FeaturedBlogCard = ({ post }) => (
  <motion.article
    className="bg-white rounded-2xl overflow-hidden shadow-md flex gap-4"
    whileHover={{ scale: 1.02 }}
  >
    <img src={post.image} alt={post.title} className="w-1/3 h-full object-cover rounded-l-2xl" />
    <div className="p-4 flex flex-col justify-between">
      <div>
        <span className="text-xs font-semibold text-[#BD9A35] uppercase">{post.category}</span>
        <h3 className="text-lg font-bold text-[#181349]">{post.title}</h3>
      </div>
      <div>
        <Link
          to={`/insights/${post.slug}`}
          className="text-[#BD9A35] font-semibold hover:underline text-sm mt-2 inline-block"
        >
          Read More →
        </Link>
      </div>
    </div>
  </motion.article>
);

export default FeaturedBlogCard;
