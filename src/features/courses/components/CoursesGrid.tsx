"use client";

import { CourseCard } from "@/features/landing/components/CourseCard";
import { useSearchParams } from "next/navigation";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { CourseFilters } from "@/features/courses/models/course.schema";
import { Pagination } from "./Pagination";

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
    is_trending: searchParams.get("is_trending") === "true" || undefined,
    is_popular: searchParams.get("is_popular") === "true" || undefined,
    name: searchParams.get("search") || undefined,
    page: currentPage,
    per_page: 20,
  };

  const { data, isLoading, error } = useCourses(filters);
  const courses = data?.courses ?? [];
  const paginate = data?.paginate;

  if (isLoading) {
    return (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-96 rounded-2xl bg-muted animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-500">Failed to load courses. Please try again.</p>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center gap-4">
        <div className="text-5xl">🔍</div>
        <p className="text-lg font-medium text-muted-foreground">
          No courses found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div>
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
