"use client";

import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import { CourseCard } from "@/features/landing/components/CourseCard";
import { useCourses } from "@/features/courses/hooks/useCourses";
import Link from "next/link";

interface ExploreMoreCoursesProps {
  /** Used to filter related courses by same category */
  categoryName?: string;
  /** Current course slug to exclude from results */
  currentSlug?: string;
}

export function ExploreMoreCourses({ currentSlug }: ExploreMoreCoursesProps) {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  const { data, isLoading } = useCourses({ per_page: 4, page: 1 });

  // Exclude current course
  const courses = (data?.courses ?? [])
    .filter((c) => c.slug !== currentSlug)
    .slice(0, 4);

  return (
    <section className="py-20 border-t border-(--border)">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h1 className="text-3xl lg:text-5xl font-black text-(--text-d1)">
              {t("details.recorded.explore.title") || "Explore more from Marketing"}
            </h1>
            <p className="text-(--text-muted) font-medium max-w-2xl">
              {t("details.recorded.explore.subtitle") || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."}
            </p>
          </div>
          <Link
            href="/courses"
            className="flex items-center gap-2 text-(--primary) font-bold hover:underline transition-all"
          >
            <span>
              {t("details.recorded.explore.viewAll") || "See all courses"}
            </span>
            <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-muted animate-pulse"
              />
            ))}
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                id={course.id}
                slug={course.slug}
                title={course.name}
                description={course.short_description}
                thumbnail={course.cover}
                instructorName={course.instructor.name}
                instructorAvatar={course.instructor.image}
                studentsCount={String(course.enrollments_count)}
                rating={String(course.rating)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
