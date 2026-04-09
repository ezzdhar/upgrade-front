"use client";

import { CourseCard } from "@/features/landing/components/CourseCard";
import { useSearchParams } from "next/navigation";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { CourseFilters } from "@/features/courses/models/course.schema";
import { Pagination } from "./Pagination";
import { cn } from "@/core/lib/utils";

export function CoursesGrid() {
  const searchParams = useSearchParams();

  const currentPage = searchParams.get("page")
    ? Number(searchParams.get("page"))
    : 1;

  const filters: CourseFilters = {
    category_id: searchParams.get("category_id") || undefined,
    sub_category_id: searchParams.get("sub_category_id") || undefined,
    level:
      (searchParams.get("level") as CourseFilters["level"]) || undefined,
    language:
      (searchParams.get("language") as CourseFilters["language"]) || undefined,
    education_stage:
      (searchParams.get("education_stage") as CourseFilters["education_stage"]) ||
      undefined,
    format: searchParams.get("format") || undefined,
    is_trending: searchParams.get("is_trending") === "true" || undefined,
    is_popular: searchParams.get("is_popular") === "true" || undefined,
    name: searchParams.get("search") || undefined,
    page: currentPage,
    per_page: 20,
  };

  const { data, isLoading, isFetching, error } = useCourses(filters);
  const courses = data?.courses ?? [];
  const paginate = data?.paginate;

  // Only show skeletons on initial load (when there's no data at all)
  const isInitialLoading = isLoading && !data;

  if (isInitialLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-[420px] rounded-2xl bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center bg-red-50 rounded-2xl border border-red-100">
        <p className="text-red-500 font-medium">Failed to load courses. Please try again.</p>
      </div>
    );
  }

  return (
    <div className={cn("transition-all duration-300", isFetching && "opacity-60 pointer-events-none")}>
      {courses.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center gap-4 bg-white border border-(--border) rounded-2xl">
          <div className="text-5xl">🔍</div>
          <p className="text-lg font-medium text-(--text-muted)">
            No courses found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.name}
              description={course.short_description}
              thumbnail={course.cover}
              instructorName={course.instructor.name}
              instructorAvatar={course.instructor.image}
              studentsCount={String(course.enrollments_count)}
              rating={String(course.rating)}
              slug={course.slug}
              isFavorite={course.is_favorite}
            />
          ))}
        </div>
      )}

      {paginate && (
        <Pagination
          currentPage={paginate.current_page}
          lastPage={paginate.last_page}
          total={paginate.total}
          perPage={paginate.per_page}
        />
      )}
    </div>
  );
}
