"use client";

import React from "react";
import { CourseDetailsHero } from "@/features/courses/components/CourseDetailsHero";
import { CourseDescription } from "@/features/courses/components/CourseDescription";
import { LearningModes } from "@/features/courses/components/LearningModes";
import { ExploreMoreCourses } from "@/features/courses/components/ExploreMoreCourses";
import { useCourseDetail } from "@/features/courses/hooks/useCourseDetail";

interface CourseDetailPageProps {
  params: { slug: string };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { data: course, isLoading, error } = useCourseDetail(params.slug);

  if (isLoading) {
    return (
      <main className="min-h-screen pt-10 pb-24">
        <div className="container mx-auto px-4 md:px-6 space-y-24">
          <div className="h-80 rounded-3xl bg-muted animate-pulse" />
          <div className="h-60 rounded-3xl bg-muted animate-pulse" />
          <div className="h-96 rounded-3xl bg-muted animate-pulse" />
        </div>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="min-h-screen pt-10 pb-24 flex items-center justify-center">
        <p className="text-red-500 text-lg font-medium">
          Failed to load course details.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 md:px-6 space-y-24">
        {/* 1. Course Information Section (Hero) */}
        <CourseDetailsHero
          course={{
            ...course,
            updated_at: course.updated_at || "",
          }}
          slug={params.slug}
          isFavorite={course.is_favorite}
        />

        {/* 2. Course Description & Learning Outcomes */}
        <CourseDescription
          whatLearn={course.what_learn}
          shortDescription={course.short_description}
        />

        {/* 3. Learning Modes (Pricing Section) */}
        <LearningModes slug={params.slug} formats={course.formats} />
      </div>

      {/* 4. Explore More Section */}
      <ExploreMoreCourses
        categoryName={course.category}
        currentSlug={params.slug}
      />
    </main>
  );
}
