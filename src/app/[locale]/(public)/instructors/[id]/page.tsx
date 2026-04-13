"use client";

import { InstructorProfileHero } from "@/features/instructors/components/InstructorProfileHero";
import { InstructorBio } from "@/features/instructors/components/InstructorBio";
import { InstructorCourses } from "@/features/instructors/components/InstructorCourses";

export default function InstructorProfilePage() {
  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Hero Section (Cover, Avatar, Stats) */}
      <InstructorProfileHero />

      <div className="space-y-0">
        {/* Biography (Data-driven, currently handles missing bio) */}
        <InstructorBio />

        {/* Instructor's Courses Grid */}
        <InstructorCourses />

        {/* Student Feedback & Reviews - Commented out as not in current design/backend */}
        {/* <InstructorFeedback /> */}
      </div>
    </main>
  );
}
