"use client";

import React from "react";
import { InstructorsHero } from "@/features/instructors/components/InstructorsHero";
import { InstructorsSearchHeader } from "@/features/instructors/components/InstructorsSearchHeader";
import { InstructorsFilterSideBar } from "@/features/instructors/components/InstructorsFilterSideBar";
import { InstructorsGrid } from "@/features/instructors/components/InstructorsGrid";
import { InstructorTestimonials } from "@/features/landing/components/InstructorTestimonials";
import { PopularInstructors } from "@/features/landing/components/PopularInstructors";

export default function InstructorsPage() {
  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24">
      {/* Hero Section */}
      <InstructorsHero />

      {/* Main Content Area */}
      <div className="container mx-auto px-4 md:px-6">
        <InstructorsSearchHeader />

        <div className="flex flex-col lg:flex-row gap-12 pb-24">
          {/* Sidebar */}
          <div className="lg:w-80 shrink-0">
            <InstructorsFilterSideBar />
          </div>

          {/* Grid */}
          <InstructorsGrid />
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
