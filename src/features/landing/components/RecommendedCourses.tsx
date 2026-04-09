"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { useTranslation } from "@/core/i18n/hooks";
import { CourseCard } from "./CourseCard";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { CourseFilters } from "@/features/courses/models/course.schema";

interface IProps {
  sectionName: string;
  sectionDescription: string;
  filters?: CourseFilters;
}

export function RecommendedCourses({
  sectionName,
  sectionDescription,
  filters = {},
}: IProps) {
  const { locale } = useParams();
  const { t } = useTranslation("home");

  const { data, isLoading } = useCourses({
    per_page: 4,
    ...filters,
  });

  const courses = data?.courses ?? [];
  const ArrowIcon = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <section className="py-16 bg-white">
      <div className="container">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-[#2F215A] mb-2 px-1">
            {t(sectionName)}
          </h2>
          <p className="text-lg text-(--text-d3) px-1">
            {t(sectionDescription)}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-[400px] rounded-2xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-1">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.name}
                description={course.short_description}
                thumbnail={course.cover}
                instructorName={course.instructor.name}
                instructorAvatar={
                  course.instructor.image || "/images/profile.svg"
                }
                studentsCount={String(course.enrollments_count)}
                rating={String(course.rating)}
                slug={course.slug}
                isFavorite={course.is_favorite}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-gray-400">
            {t("common:noCoursesFound") || "No courses found"}
          </div>
        )}

        {/* Footer Link */}
        <div className="mt-12 flex justify-end px-1">
          <Link
            href={`/${locale}/courses`}
            className="group flex items-center gap-2 text-(--p-d1) font-bold text-lg hover:text-(--primary) transition-colors"
          >
            <span>{t("recommended.showAll")}</span>
            <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
