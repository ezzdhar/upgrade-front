"use client";

import React from "react";
import Image from "next/image";
import { Star, Clock, Check } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { RecommendedPaths } from "./RecommendedPaths";

export function EnrolledSidebar() {
  const { t } = useTranslation("courses");

  const outcomes = [
    "Understand AI agents and the underlying technology",
    "Understand key Artificial Intelligence concepts and build a solid foundation",
    "How to build AI agents",
    "How to skyrocket productivity using AI agents",
    "Acquire an understanding of different AI agent types",
    "Understand why AI agent architecture is essential for building effective systems",
  ];

  return (
    <aside className="w-full space-y-8">
      {/* Course Overview Card */}
      <div className="bg-white border border-(--border) rounded-3xl p-6 shadow-sm overflow-hidden">
        {/* Course Image */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-6 group cursor-pointer">
          <Image
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop"
            alt="Course Thumbnail"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="space-y-4 text-start">
          <span className="px-3 py-1 bg-(--p-l5) text-(--primary) rounded-full text-[10px] font-bold uppercase tracking-wider">
            Industrial Measurement Systems
          </span>

          <h2 className="text-xl font-black text-(--text-d1) leading-tight">
            Complete Full-Stack Web Development Masterclass
          </h2>

          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#FFD130] fill-[#FFD130]" />
            <span className="text-xs font-bold text-(--text-d1)">5.0</span>
            <span className="text-xs text-(--text-muted)">(2,340 reviews)</span>
          </div>

          <div className="flex items-center gap-3 py-2 border-y border-(--bg-l1)">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-(--primary)">
              <Image
                src="https://i.pravatar.cc/100?u=nasser"
                alt="Instructor"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-(--text-d1)">
                Mohamed Nasser
              </span>
              <span className="text-[10px] text-(--text-muted) font-medium">
                UI UX Designer
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-(--text-d3) font-bold">
            <Clock className="w-4 h-4 text-(--primary)" />
            42 {t("recorded.enrollment.features.duration")}
          </div>

          {/* Progress Section */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-(--text-d1)">
                {t("recorded.enrollment.progress")}
              </span>
              <span className="text-sm font-black text-(--text-muted)">
                32%
              </span>
            </div>
            <div className="w-full h-2 bg-(--bg-l1) rounded-full overflow-hidden">
              <div
                className="h-full bg-[#34D399] rounded-full"
                style={{ width: "32%" }}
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
        <div className="space-y-4">
          {outcomes.map((outcome, idx) => (
            <div key={idx} className="flex gap-3 text-start">
              <div className="mt-1 shrink-0 bg-(--p-l5) p-0.5 rounded">
                <Check className="w-3.5 h-3.5 text-(--primary)" />
              </div>
              <span className="text-xs text-(--text-d3) leading-relaxed font-medium">
                {outcome}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Path Card */}
      <RecommendedPaths />
    </aside>
  );
}
