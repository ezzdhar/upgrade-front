"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UserCourseCard } from "./UserCourseCard";
import { useTranslation } from "@/core/i18n/hooks";
import { useMyCourses } from "../hooks/useProfile";

const PLACEHOLDER_IMAGE = "/images/course-placeholder.jpg";
const PLACEHOLDER_AVATAR = "/images/avatar.jpg";

export function MyCoursesGrid() {
  const { t } = useTranslation("profile");
  const { data: courses, isLoading } = useMyCourses();

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-[#2D264B] mb-2 font-inter">
              {t("myCourses.title")}
            </h2>
            <p className="text-lg text-(--text-d3) font-medium opacity-80">
              {t("myCourses.subtitle")}
            </p>
          </div>

          <Link
            href="/courses"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-(--border) text-(--text-d1) font-bold hover:bg-(--bg-warm) transition-all"
          >
            {t("myCourses.seeAll")}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-[32px] border border-(--border) overflow-hidden animate-pulse bg-white"
              >
                <div className="aspect-16/10 bg-[#F0EEF8]" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-[#F0EEF8] rounded w-3/4" />
                  <div className="h-3 bg-[#F0EEF8] rounded w-1/2" />
                  <div className="h-2 bg-[#F0EEF8] rounded-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (!courses || courses.length === 0) && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <p className="text-lg font-bold text-(--text-d3)">
              {t("myCourses.empty")}
            </p>
            <Link
              href="/courses"
              className="px-6 py-3 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all"
            >
              {t("myCourses.seeAll")}
            </Link>
          </div>
        )}

        {/* Grid */}
        {!isLoading && courses && courses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {courses.map((course) => (
              <UserCourseCard
                key={course.id}
                title={course.title}
                thumbnail={
                  course.image ?? course.thumbnail ?? PLACEHOLDER_IMAGE
                }
                instructorName={course.instructor_name ?? ""}
                instructorAvatar={course.instructor_image ?? PLACEHOLDER_AVATAR}
                completedVideos={course.completed_videos ?? 0}
                totalVideos={course.total_videos ?? 1}
                rating={course.rating ?? 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
