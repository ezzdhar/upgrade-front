"use client";

import React, { useState } from "react";
import { BlogsHero } from "@/features/blogs/components/BlogsHero";
import { BlogFilters } from "@/features/blogs/components/BlogFilters";
import { BlogsGrid } from "@/features/blogs/components/BlogsGrid";

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <BlogsHero />

      {/* Filters Section */}
      <BlogFilters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Grid Section */}
      <BlogsGrid />
    </main>
  );
}
