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
import DOMPurify from "isomorphic-dompurify";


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
    <section className="py-12 bg-(--bg-warm)">
      <div className="container mx-auto px-4 md:px-6 space-y-8">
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

        {/* What You'll Learn Box — rendered as HTML from API */}
        <div className="bg-white border border-(--border) rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-(--text-d1) mb-6">
            {t("details.content.whatYouWillLearn")}
          </h2>
          <div
            className="prose prose-sm max-w-none text-(--text-d3) leading-relaxed
              [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2
              [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2
              [&_li]:leading-snug"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(whatLearn),
            }}
          />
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
