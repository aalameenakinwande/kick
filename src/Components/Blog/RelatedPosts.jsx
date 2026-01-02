// /components/Blog/RelatedPosts.jsx
import React from "react";
import { Link } from "react-router-dom";

const RelatedPosts = ({ relatedPosts }) => {
  if (!relatedPosts || relatedPosts.length === 0) return null;

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-[#181349] mb-6">Related Posts</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {relatedPosts.map((r) => (
          <Link
            key={r.id}
            to={`/insights/${r.slug}`}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-102 transition"
          >
            <img src={r.image} alt={r.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <span className="text-xs font-semibold text-[#BD9A35] uppercase">{r.category}</span>
              <h3 className="text-lg font-bold text-[#181349] mt-2">{r.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedPosts;
