"use client";

import React from "react";
import { UserCircle, ArrowRight } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

export function RecommendedPaths() {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  const paths = [
    {
      title: t("details.recorded.learningPath.roles.uiux"),
      sub: t("details.recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-10 h-10" />,
    },
    {
      title: t("details.recorded.learningPath.roles.graphic"),
      sub: t("details.recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-10 h-10" />,
    },
    {
      title: t("details.recorded.learningPath.roles.product"),
      sub: t("details.recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-10 h-10" />,
    },
  ];

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-6 shadow-sm">
      <h3 className="text-lg font-black text-(--text-d1) mb-6 text-start">
        {t("details.recorded.learningPath.title")}
      </h3>
      <div className="space-y-6">
        {paths.map((path, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 group cursor-pointer"
          >
            <div className="w-12 h-12 bg-[#F3F0FF] rounded-2xl flex items-center justify-center text-(--primary) shrink-0 shadow-sm transition-transform group-hover:scale-105">
              {path.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-(--text-d1) group-hover:text-(--primary) transition-colors line-clamp-1 text-start">
                {path.title}
              </span>
              <span className="text-[10px] text-(--text-muted) font-medium italic text-start">
                {path.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-8 text-(--primary) font-bold text-xs hover:underline flex items-center justify-center gap-2">
        {t("details.recorded.learningPath.viewComplete")}
        <ArrowRight className={cn("w-3 h-3", isRtl && "rotate-180")} />
      </button>
    </div>
  );
}
