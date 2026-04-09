"use client";

import React from "react";
import Image from "next/image";
import { Star, Users, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import { Heart } from "lucide-react";
import { useToggleFavorite } from "@/features/courses/hooks/useFavorites";
import type {
  CourseDetail,
  CourseFormatDetail,
} from "@/features/courses/models/course.schema";
import { isRTL } from "@/core/i18n";

type CourseHeroData = Pick<
  CourseDetail | CourseFormatDetail,
  | "id"
  | "name"
  | "short_description"
  | "rating"
  | "enrollments_count"
  | "category"
  | "sub_category"
  | "instructor"
  | "updated_at"
  | "cover"
>;

interface CourseDetailsHeroProps {
  course: CourseHeroData;
  slug: string;
  isFavorite?: boolean;
  showImage?: boolean;
}

export function CourseDetailsHero({
  course,
  slug,
  isFavorite = false,
  showImage = true,
}: CourseDetailsHeroProps) {
  const { t, i18n } = useTranslation("courses");
  const { mutate: toggleFavorite, isPending } = useToggleFavorite();

  const handleToggleFavorite = () => {
    toggleFavorite(slug);
  };

  const fullStars = Math.round(course.rating);
  const updatedDate = course.updated_at
    ? new Date(course.updated_at).toLocaleDateString(
        i18n.language === "ar" ? "ar-EG" : "en-US",
        {
          month: "long",
          year: "numeric",
        },
      )
    : "";

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center">
      {/* Content Side */}
      <div className="flex-1 space-y-6 text-start">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider">
          <span className="px-4 py-1.5 bg-white border border-(--border) text-(--text-d2) rounded-full shadow-xs">
            {course.category}
          </span>
          <ArrowRight
            className={cn(
              "w-3 h-3 text-(--text-muted)",
              isRTL() && "rotate-180",
            )}
          />
          <span className="px-4 py-1.5 bg-white border border-(--border) text-(--primary) rounded-full shadow-xs">
            {course.sub_category}
          </span>
        </nav>

        {/* Rating & Stats */}
        <div className="flex flex-wrap items-center gap-y-3 gap-x-2 md:gap-x-4">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "w-4 h-4",
                  s <= fullStars
                    ? "text-[#FFD130] fill-[#FFD130]"
                    : "text-gray-200 fill-gray-200",
                )}
              />
            ))}
          </div>
          <span className="text-sm font-bold text-(--text-d1)">
            {course.rating.toFixed(1)}
          </span>
          <div className="hidden md:block h-4 w-px bg-(--border)" />
          <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-bold">
            <Users className="w-4 h-4 text-(--primary)" />
            {course.enrollments_count}{" "}
            {t("details.recorded.enrollment.enrolled")}
          </div>
          <div className="hidden md:block h-4 w-px bg-(--border)" />
          <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-bold">
            <Clock className="w-4 h-4 text-(--primary)" />
            {t("details.recorded.enrollment.lastUpdate")} {updatedDate}
          </div>
        </div>

        {/* Title & Favorite */}
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl lg:text-5xl font-black text-(--text-d1) leading-tight">
            {course.name}
          </h1>
          <button
            onClick={handleToggleFavorite}
            disabled={isPending}
            className="p-3 rounded-full bg-white border border-(--border) shadow-sm transition-all hover:scale-110"
          >
            <Heart
              className={cn(
                "w-6 h-6 transition-colors",
                isFavorite
                  ? "fill-red-500 text-red-500"
                  : "text-(--text-muted) hover:text-red-500",
              )}
            />
          </button>
        </div>

        {/* Description */}
        <p className="text-base text-(--text-d3) leading-relaxed max-w-3xl">
          {course.short_description}
        </p>

        {/* Instructor */}
        <div className="flex items-center gap-4 pt-4">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-(--primary)">
            {course.instructor.image ? (
              <Image
                src={course.instructor.image}
                alt={course.instructor.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-(--bg-l1) flex items-center justify-center text-(--text-muted) font-bold text-xl">
                {course.instructor.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-(--text-muted) font-bold uppercase tracking-wider">
              {t("details.info.instructor")}
            </span>
            <span className="text-lg font-black text-(--text-d1)">
              {course.instructor.name}
            </span>
          </div>
        </div>
      </div>

      {/* Image Side - Optional */}
      {showImage && (
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full max-w-[550px] aspect-4/3"
          >
            <Image
              src={course.cover}
              alt={course.name}
              fill
              className="object-cover rounded-2xl"
              priority
            />
          </motion.div>
        </div>
      )}
    </div>
  );
}
