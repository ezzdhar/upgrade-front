"use client";

import React from "react";
import {
  FileText,
  Clock,
  Trophy,
  Infinity as Forever,
  ArrowRight,
  Video,
  Users,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import type { CourseFormatDetail } from "@/features/courses/models/course.schema";

interface EnrollmentSidebarProps {
  formatData: CourseFormatDetail;
  onEnroll?: () => void;
}

export function EnrollmentSidebar({ formatData, onEnroll }: EnrollmentSidebarProps) {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  const hasDiscount =
    !formatData.is_free &&
    formatData.instead_of_price !== null &&
    formatData.instead_of_price > formatData.price;

  const discountPct = hasDiscount
    ? Math.round(
        ((formatData.instead_of_price! - formatData.price) /
          formatData.instead_of_price!) *
          100
      )
    : null;

  const features = [
    ...(formatData.lectures_count > 0
      ? [
          {
            icon: <Clock className="w-5 h-5" />,
            label: `${formatData.lectures_count} ${t("recorded.enrollment.features.lessons")}`,
          },
        ]
      : []),
    ...(formatData.videos_count !== undefined
      ? [
          {
            icon: <Video className="w-5 h-5" />,
            label: `${formatData.videos_count} ${t("recorded.enrollment.features.duration")}`,
          },
        ]
      : []),
    ...(formatData.attachments_count > 0
      ? [
          {
            icon: <FileText className="w-5 h-5" />,
            label: `${formatData.attachments_count} ${t("recorded.enrollment.features.resources")}`,
          },
        ]
      : []),
    ...(formatData.capacity !== undefined
      ? [
          {
            icon: <Users className="w-5 h-5" />,
            label: `${formatData.capacity} ${t("details.content.stats.student")}`,
          },
        ]
      : []),
    {
      icon: <Trophy className="w-5 h-5" />,
      label: t("recorded.enrollment.features.certificate"),
    },
    {
      icon: <Forever className="w-5 h-5" />,
      label: t("recorded.enrollment.features.lifetime"),
    },
  ];

  return (
    <aside className="w-full space-y-8">
      <div className="bg-white border border-(--border) rounded-3xl p-8 shadow-sm">
        {/* Price */}
        <div className="flex flex-wrap items-baseline gap-4 mb-8">
          {formatData.is_free ? (
            <span className="text-5xl font-black text-green-500">
              {t("details.modes.free") || "Free"}
            </span>
          ) : (
            <>
              <span className="text-5xl font-black text-(--text-d1)">
                {formatData.price.toLocaleString()} EGP
              </span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-(--text-muted) line-through">
                    {formatData.instead_of_price!.toLocaleString()} EGP
                  </span>
                  <div className="px-3 py-1 bg-[#F3E8FF] text-(--primary) rounded-full text-xs font-bold">
                    {discountPct}% {t("recorded.enrollment.off")}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Enroll Button */}
        <button
          onClick={onEnroll}
          className="w-full bg-(--p-d1) hover:bg-(--primary) text-white font-bold py-5 rounded-2xl text-lg shadow-lg shadow-purple-200 transition-all mb-8"
        >
          {t("recorded.enrollment.enrollNow")}
        </button>

        {/* Features List */}
        <div className="space-y-6">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 text-(--text-d3)">
              <div className="shrink-0">{feature.icon}</div>
              <span className="text-sm font-medium">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
