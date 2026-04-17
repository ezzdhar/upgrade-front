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
      icon: <UserCircle className="w-5 h-5" />,
    },
    {
      title: t("details.recorded.learningPath.roles.graphic"),
      sub: t("details.recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-5 h-5" />,
    },
    {
      title: t("details.recorded.learningPath.roles.product"),
      sub: t("details.recorded.learningPath.startsHere"),
      icon: <UserCircle className="w-5 h-5" />,
    },
  ];

  return (
    <div className="bg-white border border-(--border)/60 rounded-3xl p-6 lg:p-7 shadow-xs">
      <h3 className="text-lg font-black text-(--text-d1) mb-8">
        {t("details.recorded.learningPath.title")}
      </h3>
      <div className="space-y-6">
        {paths.map((path, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 group cursor-pointer transition-transform hover:translate-x-1"
          >
            <div className="w-10 h-10 bg-[#F3F0FF] rounded-xl flex items-center justify-center text-(--primary) shrink-0 shadow-xs group-hover:bg-(--primary) group-hover:text-white transition-all duration-300">
              {path.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-(--text-d1) group-hover:text-(--primary) transition-colors line-clamp-1">
                {path.title}
              </span>
              <span className="text-[10px] text-(--text-muted) font-bold italic">
                {path.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
      <button className="hidden not-last:w-full mt-10 p-3.5 bg-white border border-(--border)/60 rounded-2xl text-(--text-d2) font-black text-[11px] uppercase tracking-wider hover:bg-(--bg-warm) transition-all shadow-xs items-center justify-center gap-2">
        {t("details.recorded.learningPath.viewComplete")}
        <ArrowRight className={cn("w-3.5 h-3.5", isRtl && "rotate-180")} />
      </button>
    </div>
  );
}
