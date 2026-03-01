"use client";

import React from "react";
import { CourseDetailsHero } from "@/features/courses/components/CourseDetailsHero";
import { CourseDescription } from "@/features/courses/components/CourseDescription";
import { LearningModes } from "@/features/courses/components/LearningModes";
import { ExploreMoreCourses } from "@/features/courses/components/ExploreMoreCourses";

export default function CourseDetailPage() {
  return (
    <main className="min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 md:px-6 space-y-24">
        {/* 1. Course Information Section (Hero) */}
        <CourseDetailsHero />

        {/* 2. Course Description & Learning Outcomes */}
        <CourseDescription />

        {/* 3. Learning Modes (Pricing Section) */}
        <LearningModes />
      </div>

      {/* 4. Explore More Section */}
      <ExploreMoreCourses />
    </main>
  );
}
