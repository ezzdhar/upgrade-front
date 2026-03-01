"use client";

import React from "react";
import {
  User,
  FileText,
  Clock,
  Trophy,
  Infinity as Forever,
  BadgePercent,
  ArrowRight,
  UserCircle,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

export function EnrollmentSidebar() {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  const features = [
    {
      icon: <Clock className="w-5 h-5" />,
      label: `42 ${t("recorded.enrollment.features.duration")}`,
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: `75 ${t("recorded.enrollment.features.lessons")}`,
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: t("recorded.enrollment.features.resources"),
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      label: t("recorded.enrollment.features.certificate"),
    },
    {
      icon: <Forever className="w-5 h-5" />,
      label: t("recorded.enrollment.features.lifetime"),
    },
  ];

  const paths = [
    {
      title: "UI UX Designer",
      sub: t("recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-10 h-10" />,
    },
    {
      title: "Graphic Designer",
      sub: t("recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-10 h-10" />,
    },
    {
      title: "Product Designer",
      sub: t("recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-10 h-10" />,
    },
  ];

  return (
    <aside className="w-full space-y-8">
      {/* Enrollment Card */}
      <div className="bg-white border border-(--border) rounded-3xl p-8 shadow-sm">
        <div className="flex flex-wrap items-baseline gap-4 mb-8">
          <span className="text-5xl font-black text-(--text-d1)">$89.99</span>
          <span className="text-xl text-(--text-muted) line-through">
            $89.99
          </span>
          <div className="px-3 py-1 bg-[#F3E8FF] text-(--primary) rounded-full text-xs font-bold">
            75 {t("recorded.enrollment.off")}
          </div>
        </div>

        <button className="w-full bg-(--p-d1) hover:bg-(--primary) text-white font-bold py-5 rounded-2xl text-lg shadow-lg shadow-purple-200 transition-all mb-8">
          {t("recorded.enrollment.enrollNow")}
        </button>

        <div className="space-y-6">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 text-(--text-d3)">
              <div className="shrink-0">{feature.icon}</div>
              <span className="text-sm font-medium">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Path Card */}
      <div className="bg-white border border-(--border) rounded-3xl p-8 shadow-sm">
        <h3 className="text-xl font-extrabold text-(--text-d1) mb-8">
          {t("recorded.learningPath.title")}
        </h3>
        <div className="space-y-6">
          {paths.map((path, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 group cursor-pointer hover:bg-(--bg-l1) p-2 -m-2 rounded-2xl transition-colors"
            >
              <div className="w-14 h-14 bg-[#F3F0FF] rounded-2xl flex items-center justify-center text-(--primary) shrink-0 shadow-sm">
                {path.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-(--text-d1) group-hover:text-(--primary) transition-colors line-clamp-1">
                  {path.title}
                </span>
                <span className="text-xs text-(--text-muted) font-medium italic">
                  {path.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-10 text-(--primary) font-bold text-sm hover:underline flex items-center justify-center gap-2">
          {t("recorded.learningPath.viewComplete")}
          <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
        </button>
      </div>
    </aside>
  );
}
