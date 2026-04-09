"use client";

import React from "react";
import Image from "next/image";
import { Star, Clock } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { RecommendedPaths } from "./RecommendedPaths";
import type { CourseFormatDetail, EnrollmentStatus } from "@/features/courses/models/course.schema";

interface EnrolledSidebarProps {
  formatData: CourseFormatDetail;
  enrollment: EnrollmentStatus;
}

export function EnrolledSidebar({ formatData, enrollment }: EnrolledSidebarProps) {
  const { t } = useTranslation("courses");

  const progress = enrollment.progress ?? 0;

  return (
    <aside className="w-full space-y-8">
      {/* Course Overview Card */}
      <div className="bg-white border border-(--border) rounded-3xl p-6 shadow-sm overflow-hidden">
        {/* Course Image */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-6 group">
          <Image
            src={formatData.cover}
            alt={formatData.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="space-y-4 text-start">
          <span className="px-3 py-1 bg-(--p-l5) text-(--primary) rounded-full text-[10px] font-bold uppercase tracking-wider">
            {formatData.sub_category}
          </span>

          <h2 className="text-xl font-black text-(--text-d1) leading-tight">
            {formatData.name}
          </h2>

          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#FFD130] fill-[#FFD130]" />
            <span className="text-xs font-bold text-(--text-d1)">{formatData.rating.toFixed(1)}</span>
            <span className="text-xs text-(--text-muted)">({formatData.enrollments_count} {t("details.recorded.enrollment.enrolled")})</span>
          </div>

          <div className="flex items-center gap-3 py-2 border-y border-(--bg-l1)">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-(--primary)">
              {formatData.instructor.image ? (
                 <Image
                  src={formatData.instructor.image}
                  alt={formatData.instructor.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-(--bg-l1) flex items-center justify-center text-(--text-muted) font-bold">
                  {formatData.instructor.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-(--text-d1)">
                {formatData.instructor.name}
              </span>
              <span className="text-[10px] text-(--text-muted) font-medium">
                {t("details.info.instructor")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-(--text-d3) font-bold">
            <Clock className="w-4 h-4 text-(--primary)" />
            {formatData.lectures_count} {t("details.recorded.curriculum.lectures")}
          </div>

          {/* Progress Section */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-(--text-d1)">
                {t("details.recorded.enrollment.progress")}
              </span>
              <span className="text-sm font-black text-(--text-muted)">
                {progress}%
              </span>
            </div>
            <div className="w-full h-2 bg-(--bg-l1) rounded-full overflow-hidden">
              <div
                className="h-full bg-[#34D399] rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* What you'll learn card */}
      <div className="bg-white border border-(--border) rounded-3xl p-6 shadow-sm">
        <h3 className="text-lg font-black text-(--text-d1) mb-6 text-start">
          {t("details.content.outcomesTitle")}
        </h3>
        <div
          className="prose prose-sm max-w-none text-(--text-d3) leading-relaxed
            [&_ul]:list-none [&_ul]:p-0 [&_ul]:space-y-4
            [&_li]:flex [&_li]:gap-3 [&_li]:text-start
            [&_li]:before:content-['✓'] [&_li]:before:bg-(--p-l5) [&_li]:before:text-(--primary) 
            [&_li]:before:w-5 [&_li]:before:h-5 [&_li]:before:flex [&_li]:before:items-center 
            [&_li]:before:justify-center [&_li]:before:rounded [&_li]:before:font-black"
          dangerouslySetInnerHTML={{ __html: formatData.what_learn }}
        />
      </div>

      {/* Recommended Path Card */}
      <RecommendedPaths />
    </aside>
  );
}
