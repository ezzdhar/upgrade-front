"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  PlayCircle,
  FileText,
  Lock,
  ChevronUp,
  HelpCircle,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import { useCourseSections } from "@/features/courses/hooks/useCourseSections";
import type { Lecture } from "@/features/courses/models/course.schema";

interface CourseCurriculumProps {
  formatId: number;
  showMeetingLinks?: boolean;
  isEnrolled?: boolean;
  activeVideoUrl?: string | null;
  onVideoSelect?: (url: string | null) => void;
}

export function CourseCurriculum({
  formatId,
  showMeetingLinks = false,
  isEnrolled = false,
  activeVideoUrl: externalActiveVideoUrl,
  onVideoSelect,
}: CourseCurriculumProps) {
  const { t } = useTranslation("courses");
  const { data, isLoading, error } = useCourseSections(formatId);
  const sections = data?.sections ?? [];

  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  const [internalActiveVideoUrl, setInternalActiveVideoUrl] = useState<string | null>(null);

  const activeVideoUrl = externalActiveVideoUrl !== undefined ? externalActiveVideoUrl : internalActiveVideoUrl;
  const setActiveVideoUrl = onVideoSelect || setInternalActiveVideoUrl;

  const toggleSection = (id: number) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const getIcon = (lecture: Lecture) => {
    if (lecture.assignment) {
      return <HelpCircle className="w-5 h-5 text-(--text-muted)" />;
    }
    switch (lecture.delivery_mode) {
      case "video":
        return <PlayCircle className="w-5 h-5 text-(--text-muted)" />;
      case "attachment":
        return <FileText className="w-5 h-5 text-(--text-muted)" />;
      default:
        return <FileText className="w-5 h-5 text-(--text-muted)" />;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white border border-(--border) rounded-3xl overflow-hidden shadow-sm">
        <div className="p-8 border-b border-(--border)">
          <div className="h-7 w-48 bg-muted animate-pulse rounded" />
        </div>
        <div className="divide-y divide-(--border)">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-6">
              <div className="h-5 bg-muted animate-pulse rounded w-3/4 mb-2" />
              <div className="h-3 bg-muted animate-pulse rounded w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || sections.length === 0) {
    return (
      <div className="bg-white border border-(--border) rounded-3xl p-10 shadow-sm text-center">
        <p className="text-(--text-muted) font-medium">
          {error ? "Failed to load curriculum." : "No curriculum available yet."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-(--border) rounded-3xl overflow-hidden shadow-sm">
        <div className="p-8 border-b border-(--border) bg-[#FDFDFF]">
          <h2 className="text-2xl font-black text-(--text-d1)">
            {t("recorded.curriculum.title") || "Course Content"}
          </h2>
        </div>

        <div className="divide-y divide-(--border)">
          {sections.map((section) => {
            const isExpanded = expandedSections.includes(section.id);
            return (
              <div key={section.id} className="group">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between p-6 hover:bg-(--bg-l1) transition-colors text-start"
                >
                  <div className="flex-1 space-y-1">
                    <h3 className="text-lg font-bold text-(--text-d1)">
                      {section.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-(--text-muted) font-medium">
                      <span>
                        {section.lectures_count}{" "}
                        {t("recorded.curriculum.lectures")}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 ml-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 ml-4 shrink-0" />
                  )}
                </button>

                {isExpanded && section.lectures.length > 0 && (
                  <div className="bg-white px-4 pb-4">
                    <div className="space-y-2">
                      {section.lectures.map((lecture) => {
                        const canWatch =
                          lecture.is_preview ||
                          (isEnrolled && lecture.video_url);

                        return (
                          <div
                            key={lecture.id}
                            className={cn(
                              "flex items-center justify-between p-4 rounded-2xl transition-colors group/lesson",
                              canWatch
                                ? "hover:bg-[#F3F0FF] cursor-pointer"
                                : "cursor-default opacity-70"
                            )}
                            onClick={() => {
                              if (
                                canWatch &&
                                lecture.video_url &&
                                lecture.delivery_mode === "video"
                              ) {
                                setActiveVideoUrl(
                                  activeVideoUrl === lecture.video_url
                                    ? null
                                    : lecture.video_url
                                );
                              }
                            }}
                          >
                            <div className="flex items-center gap-4">
                              <div className="shrink-0">{getIcon(lecture)}</div>
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-(--text-d1) line-clamp-1">
                                  {lecture.title}
                                </span>
                                {lecture.assignment && (
                                  <span className="text-[10px] text-(--text-muted) font-medium">
                                    {lecture.assignment.questions_count}{" "}
                                    {t("recorded.curriculum.questions") ||
                                      "questions"}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-4 shrink-0">
                              {showMeetingLinks ? (
                                <button className="flex items-center gap-2 px-4 py-2 bg-(--bg-warm) border border-(--border) rounded-xl text-xs font-black text-(--text-d1) hover:bg-(--primary) hover:text-white hover:border-(--primary) transition-all">
                                  <PlayCircle className="w-4 h-4" />
                                  <span>
                                    {t(
                                      "details.recorded.privateLive.joinMeeting"
                                    )}
                                  </span>
                                </button>
                              ) : lecture.is_preview ? (
                                <span className="text-xs font-extrabold text-(--primary) hover:underline uppercase tracking-wider">
                                  {t("recorded.curriculum.preview")}
                                </span>
                              ) : isEnrolled ? (
                                <PlayCircle className="w-4 h-4 text-(--primary)" />
                              ) : (
                                <Lock className="w-4 h-4 text-(--text-muted)" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {data?.paginate && data.paginate.last_page > 1 && (
          <div className="p-6 bg-[#FDFDFF] border-t border-(--border)">
            <p className="text-center text-sm text-(--text-muted) font-medium">
              {data.paginate.total} {t("recorded.curriculum.totalSections") || "sections total"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
