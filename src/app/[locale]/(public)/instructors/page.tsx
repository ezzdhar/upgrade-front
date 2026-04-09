"use client";

import { InstructorsHero } from "@/features/instructors/components/InstructorsHero";
import { InstructorsSearchHeader } from "@/features/instructors/components/InstructorsSearchHeader";
import { InstructorsFilterSideBar } from "@/features/instructors/components/InstructorsFilterSideBar";
import { InstructorsGrid } from "@/features/instructors/components/InstructorsGrid";
import { InstructorTestimonials } from "@/features/landing/components/InstructorTestimonials";
import { PopularInstructors } from "@/features/landing/components/PopularInstructors";
import { Suspense } from "react";

export default function InstructorsPage() {
  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24">
      {/* Hero Section */}
      <InstructorsHero />

      <div className="container mx-auto px-4 md:px-6 pb-24">
        {/* Search & Filters Header */}
        <Suspense>
          <InstructorsSearchHeader />
        </Suspense>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-auto lg:shrink-0">
            <Suspense>
              <InstructorsFilterSideBar />
            </Suspense>
          </div>

          {/* Main Content: Instructor Grid + Pagination */}
          <div className="flex-1 w-full min-w-0">
            <Suspense>
              <InstructorsGrid />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Additional Sections */}
      <div className="space-y-0">
        <InstructorTestimonials />
        <PopularInstructors />
      </div>
    </main>
  );
}
