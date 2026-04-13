"use client";

import { InstructorsHero } from "@/features/instructors/components/InstructorsHero";
import { InstructorsGrid } from "@/features/instructors/components/InstructorsGrid";
import { InstructorTestimonials } from "@/features/landing/components/InstructorTestimonials";
import { Suspense } from "react";

export default function InstructorsPage() {
  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24">
      {/* Hero Section */}
      <InstructorsHero />

      <div className="container mx-auto px-4 md:px-6 pb-24 pt-10">
        {/* Main Content: Instructor Grid + Pagination */}
        <div className="flex-1 w-full min-w-0">
          <Suspense>
            <InstructorsGrid />
          </Suspense>
        </div>
      </div>

      {/* Additional Sections */}
      <div className="space-y-0">
        <InstructorTestimonials />
      </div>
    </main>
  );
}
