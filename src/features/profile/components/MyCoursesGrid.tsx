"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UserCourseCard, UserCourseCardSkeleton } from "./UserCourseCard";
import { useTranslation } from "@/core/i18n/hooks";
import { useMyCourses } from "../hooks/useProfile";
import { useParams } from "next/navigation";

const PLACEHOLDER_IMAGE = "/images/course-placeholder.jpg";
const PLACEHOLDER_AVATAR = "/images/avatar.jpg";

export function MyCoursesGrid() {
  const { locale } = useParams();
  const { t } = useTranslation("profile");
  const { data, isLoading } = useMyCourses();
  const courses = data?.courses || [];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-[#2D264B] mb-2 font-inter">
              {t("myCourses.title")}
            </h2>
            <p className="text-lg text-[#666666] font-medium">
              {t("myCourses.subtitle")}
            </p>
          </div>

          <Link
            href={`/${locale}/courses`}
            className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-(--border) text-[#222222] font-bold hover:bg-[#F6F5FF] transition-all"
          >
            {t("myCourses.seeAll")}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {isLoading ? (
            [1, 2, 3].map((i) => <UserCourseCardSkeleton key={i} />)
          ) : courses.length > 0 ? (
            courses.map((course, idx) => (
              <UserCourseCard
                key={`${course.id}-${idx}`}
                title={course?.title || course?.name || ""}
                slug={course?.slug || ""}
                thumbnail={course?.cover || PLACEHOLDER_IMAGE}
                instructorName={course?.instructor_name || ""}
                instructorAvatar={
                  course?.instructor_image || PLACEHOLDER_AVATAR
                }
                completedVideos={course?.completed_videos || 0}
                totalVideos={course?.total_videos || 1}
                rating={course.rating || 0}
                description={course?.short_description || ""}
              />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-24 gap-4 text-center">
              <p className="text-lg font-bold text-[#666666]">
                {t("myCourses.empty")}
              </p>
              <Link
                href={`/${locale}/courses`}
                className="px-6 py-3 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all"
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
