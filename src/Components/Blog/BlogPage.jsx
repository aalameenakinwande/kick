// /components/Blog/BlogPage.jsx
import React, { useState } from "react";
import LatestBlog from "./LatestBlog";
import FeaturedBlogCard from "./FeaturedBlogCard";
import BlogCard from "./BlogCard";
import CategoryFilter from "./CategoryFilter";
import { blogPosts } from "./posts";

const categories = ["All", "Innovation", "Partnerships", "Streaming", "Storytelling & FDI"];

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Determine latest by sorting dates (safer than fixed index)
  const postsSorted = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
  const latestPost = postsSorted[0];
  const featuredPosts = postsSorted.filter((p) => p.featured && p.id !== latestPost.id);

  const remaining = postsSorted.filter((p) => p.id !== latestPost.id && !p.featured);

  const filteredPosts =
    activeCategory === "All"
      ? remaining
      : remaining.filter((post) => post.category === activeCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-12 lg:py-44">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-[#181349] mb-2">Kick The Narrative</h1>
        <p className="text-gray-600 text-lg">
          Insights on Africa’s Innovation, Partnerships, Streaming, and Storytelling.
        </p>
      </div>

      {/* TOP SECTION: Latest + Featured (BEFORE TOGGLE) */}
      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {latestPost && <LatestBlog post={latestPost} />}

        <div className="lg:w-1/3 flex flex-col gap-6">
          {featuredPosts.map((post) => (
            <FeaturedBlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
      < hr className="mb-16 text-black"/>

      {/* CATEGORY FILTER & BLOG GRID */}
      <div className="mb-10">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
