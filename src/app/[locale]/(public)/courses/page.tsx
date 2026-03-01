"use client";

import { CoursesHero } from "@/features/courses/components/CoursesHero";
import { CoursesSearchHeader } from "@/features/courses/components/CoursesSearchHeader";
import { CoursesFilterSideBar } from "@/features/courses/components/CoursesFilterSideBar";
import { CoursesGrid } from "@/features/courses/components/CoursesGrid";

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <CoursesHero />

      <div className="container mx-auto px-4 md:px-6 pb-24">
        {/* Search & Header */}
        <CoursesSearchHeader />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-auto lg:shrink-0">
            <CoursesFilterSideBar />
          </div>

          {/* Main Content: Course Grid */}
          <div className="flex-1 w-full">
            <CoursesGrid />

            {/* Pagination Placeholder if needed */}
            <div className="mt-12 flex justify-center">
              {/* Pagination Component would go here */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
