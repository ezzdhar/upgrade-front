"use client";

import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useParams } from "next/navigation";
import { useFavorites } from "@/features/courses/hooks/useFavorites";
import { CourseCard } from "@/features/landing/components/CourseCard";

export function FavoritesGrid() {
  const { locale } = useParams();
  const { t } = useTranslation("profile");
  const { data, isLoading } = useFavorites();
  const courses = data?.data || [];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-[#2D264B] mb-2 font-inter">
              {t("favorites.title")}
            </h2>
            <p className="text-lg text-[#666666] font-medium">
              {t("favorites.subtitle")}
            </p>
          </div>

          <Link
            href={`/${locale}/courses`}
            className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-(--border) text-[#222222] font-bold hover:bg-[#F6F5FF] transition-all"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
            {t("myCourses.seeAll")}
          </Link>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {isLoading ? (
            [1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[420px] rounded-3xl bg-[#FAF9FF] animate-pulse border border-(--border)"
              />
            ))
          ) : courses.length > 0 ? (
            courses.map((course) => (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.name}
                description={course.short_description}
                thumbnail={course.cover}
                instructorName={course.instructor?.name || t("favorites.unknownInstructor") || "Instructor"}
                instructorAvatar={course.instructor?.image || "/images/avatar.jpg"}
                studentsCount={String(course.enrollments_count)}
                rating={String(course.rating)}
                slug={course.slug}
                isFavorite={course.is_favorite}
                hideInstructor={true}
                hideStudents={true}
              />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-24 gap-6 text-center">
              <div className="w-20 h-20 rounded-full bg-[#F6F5FF] flex items-center justify-center">
                <Heart className="w-10 h-10 text-[#41337A] opacity-20" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold text-[#2D264B]">
                  {t("favorites.empty")}
                </p>
                <p className="text-[#666666] max-w-md mx-auto">
                  {t("favorites.subtitle")}
                </p>
              </div>
              <Link
                href={`/${locale}/courses`}
                className="px-8 py-4 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all shadow-lg shadow-[#2D264B]/20"
              >
                {t("myCourses.seeAll")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
