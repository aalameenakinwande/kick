// /components/Blog/BlogContent.jsx
import React from "react";

const BlogContent = ({ content }) => (
  <article
    className="prose prose-lg text-gray-700 max-w-none mb-12"
    dangerouslySetInnerHTML={{ __html: content }}
  />
);

export default BlogContent;
