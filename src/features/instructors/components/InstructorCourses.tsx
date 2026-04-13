/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useParams } from "next/navigation";
import { CourseCard } from "@/features/landing/components/CourseCard";
import { useTranslation } from "@/core/i18n/hooks";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInstructorDetails } from "../hooks/useInstructors";

export function InstructorCourses() {
  const { t } = useTranslation("instructors");
  const { id } = useParams<{ id: string }>();

  const { data: instructor, isLoading } = useInstructorDetails(id);

  if (isLoading) return null;
  if (!instructor || !instructor.courses || instructor.courses.length === 0)
    return null;

  const courses = instructor.courses;

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-[#2D264B] mb-3">
            {t("profile.myCourses.title")}
          </h2>
          <p className="text-lg text-[#666666]">
            {t("profile.myCourses.subtitle")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course: any) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.name}
              description={course.short_description}
              thumbnail={course.cover}
              instructorName={course.instructor.name}
              instructorAvatar={course.instructor.image}
              studentsCount={course.enrollments_count?.toString() || "0"}
              rating={String(course.rating || 0)}
              slug={course.slug}
            />
          ))}
        </div>

        {/* Show All Link */}
        <div className="mt-12 flex justify-end">
          <Link
            href={`/${id}/courses`}
            className="flex items-center gap-2 text-[#41337A] font-bold text-lg hover:gap-3 transition-all"
          >
            {t("profile.myCourses.showAll")}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
