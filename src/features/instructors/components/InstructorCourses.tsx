"use client";

import React from "react";
import { useParams } from "next/navigation";
import { CourseCard } from "@/features/landing/components/CourseCard";
import { useTranslation } from "@/core/i18n/hooks";
import { useCourses } from "@/features/courses/hooks/useCourses";

export function InstructorCourses() {
  const { t } = useTranslation("instructors");
  const { id } = useParams<{ id: string }>();

  const { data: courses, isLoading } = useCourses({
    instructor_id: id,
  });

  if (isLoading) return null;
  if (!courses || courses.courses.length === 0) return null;

  return (
    <section className="py-16 bg-(--bg-warm)">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-10 text-center md:text-start">
          <h2 className="text-3xl md:text-4xl font-black text-(--text-d1) mb-3">
            {t("profile.myCourses.title")}
          </h2>
          <p className="text-lg text-(--text-d3)">
            {t("profile.myCourses.subtitle")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses?.courses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.name}
              description={course.short_description}
              thumbnail={course.cover}
              instructorName={course.instructor.name}
              instructorAvatar={course.instructor.image}
              studentsCount={course.enrollments_count.toString()}
              rating={String(course.rating)}
              slug={course.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
