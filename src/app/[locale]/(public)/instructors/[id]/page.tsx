"use client";

import React from "react";
import { InstructorProfileHero } from "@/features/instructors/components/InstructorProfileHero";
import { InstructorBio } from "@/features/instructors/components/InstructorBio";
import { InstructorCourses } from "@/features/instructors/components/InstructorCourses";
import { InstructorFeedback } from "@/features/instructors/components/InstructorFeedback";

export default function InstructorProfilePage() {
  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24">
      {/* Hero Section (Cover, Avatar, Stats, Social) */}
      <InstructorProfileHero />

      {/* Biography, Expertise, Education */}
      <InstructorBio />

      {/* Instructor's Courses Grid */}
      <InstructorCourses />

      {/* Student Feedback & Reviews */}
      <InstructorFeedback />
    </main>
  );
}
