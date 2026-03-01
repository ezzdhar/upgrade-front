"use client";

import React from "react";
import { BlogDetailHero } from "@/features/blogs/components/BlogDetailHero";
import { BlogSidebar } from "@/features/blogs/components/BlogSidebar";
import { BlogContent } from "@/features/blogs/components/BlogContent";

export default function BlogDetailPage() {
  return (
    <main className="min-h-screen bg-white pb-20">
      {/* Hero Header */}
      <BlogDetailHero />

      {/* Main Layout: Sidebar & Content */}
      <div className="container mx-auto px-4 md:px-6 pt-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 max-w-6xl mx-auto">
          {/* Sticky Sidebar */}
          <BlogSidebar />

          {/* Article Content */}
          <BlogContent />
        </div>
      </div>
    </main>
  );
}
