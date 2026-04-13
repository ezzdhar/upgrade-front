"use client";

import React, { useState } from "react";
import {
  Users,
  Clock,
  FileText,
  Megaphone,
  ChevronDown,
  ChevronUp,
  Video,
  MonitorPlay,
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
  videosCount?: number;
  sessionsCount?: number;
  meetingsCount?: number;
}

export function CourseDescription({
  shortDescription,
  whatLearn,
  studentsCount,
  documentsCount,
  videosCount,
  sessionsCount,
  meetingsCount,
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {whatLearn
              ? whatLearn
                  .replace(/<\/?div>/gi, "")
                  .split(/<br\s*\/?>/i)
                  .map((item) => item.trim())
                  .filter((item) => item.length > 0)
                  .map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="shrink-0 mt-1">
                        <div className="w-5 h-5 border border-(--border) text-(--primary) rounded-md flex items-center justify-center shadow-sm">
                          <span className="text-[10px] font-black italic">✓</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-(--text-d2) leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))
              : null}
          </div>
        </div>

        {/* This Course Includes Box */}
        <div className="bg-white border border-(--border)/60 rounded-3xl p-8 lg:p-10 shadow-xs">
          <h2 className="text-2xl font-black text-(--text-d1) mb-8">
            {t("details.content.thisCourseIncludes")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {/* Format Specific Metric */}
            {videosCount !== undefined && (
              <div className="flex items-center gap-3">
                <MonitorPlay className="w-5 h-5 text-(--text-muted) shrink-0" />
                <span className="text-sm font-bold text-(--text-d2)">
                  {videosCount} {t("details.recorded.enrollment.features.lessons")}
                </span>
              </div>
            )}
            
            {sessionsCount !== undefined && (
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-(--text-muted) shrink-0" />
                <span className="text-sm font-bold text-(--text-d2)">
                  {sessionsCount} {t("details.modes.onsite") || "Sessions"}
                </span>
              </div>
            )}

            {meetingsCount !== undefined && (
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5 text-(--text-muted) shrink-0" />
                <span className="text-sm font-bold text-(--text-d2)">
                  {meetingsCount} {t("details.recorded.curriculum.zoom") || "Zoom Meetings"}
                </span>
              </div>
            )}

            {/* Shared Metrics */}
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-(--text-muted) shrink-0" />
              <span className="text-sm font-bold text-(--text-d2)">
                {studentsCount || 25} {t("details.recorded.enrollment.features.capacity") || "Student Capacity"}
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-(--text-muted) shrink-0" />
              <span className="text-sm font-bold text-(--text-d2)">
                {t("details.content.stats.time")}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-(--text-muted) shrink-0" />
              <span className="text-sm font-bold text-(--text-d2)">
                {documentsCount || 0} {t("details.content.stats.doc")}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Megaphone className="w-5 h-5 text-(--text-muted) shrink-0" />
              <span className="text-sm font-bold text-(--text-d2) leading-tight">
                {t("details.content.stats.outcome")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
