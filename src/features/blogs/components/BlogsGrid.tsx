"use client";

import React, { useState } from "react";
import { BlogCard } from "./BlogCard";
import { Pagination } from "@/components/ui/pagination";

export function BlogsGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 98; // From Figma mock

  const blogs = Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    title: "How Structured Learning Builds Real Career Skills",
    excerpt:
      "Discover how organized learning paths, practical projects, and consistent practice help students transform knowledge into real-world skills .......",
    date: "August 6, 2025",
    thumbnail: `/images/blog-${(i % 3) + 1}.jpg`,
  }));

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>

        <div className="mt-20">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </section>
  );
}
