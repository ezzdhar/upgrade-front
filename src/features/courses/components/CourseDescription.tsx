"use client";

import React, { useState } from "react";
import {
  Users,
  Clock,
  FileText,
  Megaphone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
// Simple client-safe HTML sanitizer — strips script/iframe tags
function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")
    .replace(/javascript:/gi, "");
}


interface CourseDescriptionProps {
  /** Full HTML description from the API. Rendered safely via innerHTML. */
  shortDescription: string;
  /** HTML list string from the API (<ul><li>...</li></ul>) */
  whatLearn: string;
  studentsCount?: number;
  documentsCount?: number;
}

export function CourseDescription({
  shortDescription,
  whatLearn,
  studentsCount,
  documentsCount,
}: CourseDescriptionProps) {
  const { t } = useTranslation("courses");
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="space-y-8 pb-12">
      <div className="space-y-8">
        {/* Description Box */}
        <div className="bg-white border border-(--border) rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-(--text-d1) mb-6">
            {t("details.content.description")}
          </h2>
          <div
            className={cn(
              "text-(--text-d3) leading-relaxed overflow-hidden transition-all duration-300",
              !isExpanded && "max-h-[160px]"
            )}
          >
            <p>{shortDescription}</p>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-(--primary) font-bold mt-6 hover:underline"
          >
            {isExpanded ? (
              <>
                {t("details.content.showLess")}{" "}
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                {t("details.content.showMore")}{" "}
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* What You'll Learn Box */}
        <div className="bg-white border border-(--border)/60 rounded-3xl p-8 lg:p-10 shadow-xs">
          <h2 className="text-2xl font-black text-(--text-d1) mb-8">
            {t("details.content.whatYouWillLearn")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
            {whatLearn
              ? whatLearn
                  .replace(/<\/?div>/gi, "")
                  .split(/<br\s*\/?>/i)
                  .map((item) => item.trim())
                  .filter((item) => item.length > 0)
                  .map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="shrink-0 mt-1">
                        <div className="w-5 h-5 bg-[#F5F3FF] text-(--primary) rounded flex items-center justify-center">
                          <span className="text-[10px] font-black">✓</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-(--text-d2) leading-snug">
                        {item}
                      </span>
                    </div>
                  ))
              : null}
          </div>
        </div>

        {/* This Course Includes Box */}
        <div className="bg-white border border-(--border) rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-(--text-d1) mb-8">
            {t("details.content.thisCourseIncludes")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-16">
            {studentsCount !== undefined && (
              <div className="flex items-center gap-4">
                <div className="p-3 bg-(--bg-l1) rounded-xl">
                  <Users className="w-6 h-6 text-(--text-d3)" />
                </div>
                <span className="text-lg font-medium text-(--text-d2)">
                  {studentsCount} {t("details.content.stats.student")}
                </span>
              </div>
            )}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-(--bg-l1) rounded-xl">
                <Clock className="w-6 h-6 text-(--text-d3)" />
              </div>
              <span className="text-lg font-medium text-(--text-d2)">
                {t("details.content.stats.time")}
              </span>
            </div>
            {documentsCount !== undefined && (
              <div className="flex items-center gap-4">
                <div className="p-3 bg-(--bg-l1) rounded-xl">
                  <FileText className="w-6 h-6 text-(--text-d3)" />
                </div>
                <span className="text-lg font-medium text-(--text-d2)">
                  {documentsCount} {t("details.content.stats.doc")}
                </span>
              </div>
            )}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-(--bg-l1) rounded-xl">
                <Megaphone className="w-6 h-6 text-(--text-d3)" />
              </div>
              <span className="text-lg font-medium text-(--text-d2)">
                {t("details.content.stats.outcome")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
