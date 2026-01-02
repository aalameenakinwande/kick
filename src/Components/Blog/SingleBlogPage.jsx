// /components/Blog/SingleBlogPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "./posts";
import BlogHeader from "./BlogHeader";
import BlogContent from "./BlogContent";
import RelatedPosts from "./RelatedPosts";

const SingleBlogPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find((b) => b.slug === slug);

  if (!post) return <p className="text-center mt-20">Blog not found.</p>;

  const relatedPosts = blogPosts.filter((b) => b.id !== post.id && b.category === post.category);

  return (
    <div className="max-w-[900px] mx-auto px-6 py-12">
      <BlogHeader post={post} />

      <BlogContent content={post.content} />

      <div className="mb-12 text-center">
        <Link
          to="/insights"
          className="bg-[#BD9A35] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#181349] transition"
        >
          Explore more KTN stories
        </Link>
      </div>

      <RelatedPosts relatedPosts={relatedPosts} />
    </div>
  );
};

export default SingleBlogPage;
