"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  PlayCircle,
  FileText,
  Lock,
  ChevronUp,
  HelpCircle,
  Video,
  Users,
  ExternalLink,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import i18n from "@/core/i18n";
import { cn } from "@/core/lib/utils";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCourseSections } from "@/features/courses/hooks/useCourseSections";
import type {
  Lecture,
  PaginateMeta,
} from "@/features/courses/models/course.schema";
import { motion, AnimatePresence } from "framer-motion";

interface CourseCurriculumProps {
  formatId: number;
  showMeetingLinks?: boolean;
  isEnrolled?: boolean;
  activeVideoUrl?: string | null;
  onVideoSelect?: (url: string | null) => void;
  paginate?: PaginateMeta | null;
}

export function CourseCurriculum({
  formatId,
  showMeetingLinks = false,
  isEnrolled = false,
  activeVideoUrl: externalActiveVideoUrl,
  onVideoSelect,
  paginate,
}: CourseCurriculumProps) {
  const { t } = useTranslation("courses");
  const { locale, slug: courseId } = useParams();
  const { data, isLoading, error } = useCourseSections(formatId);
  const sections = data?.sections ?? [];

  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  const [internalActiveVideoUrl, setInternalActiveVideoUrl] = useState<
    string | null
  >(null);

  const activeVideoUrl =
    externalActiveVideoUrl !== undefined
      ? externalActiveVideoUrl
      : internalActiveVideoUrl;
  const setActiveVideoUrl = onVideoSelect || setInternalActiveVideoUrl;

  const toggleSection = (id: number) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  // Auto-expand first section on load
  React.useEffect(() => {
    if (sections.length > 0 && expandedSections.length === 0) {
      setExpandedSections([sections[0].id]);
    }
  }, [sections]);

  const getIcon = (lecture: Lecture) => {
    if (lecture.assignment) {
      return (
        <div className="w-10 h-10 bg-[#FFD130]/10 rounded-xl flex items-center justify-center text-[#FFD130] shrink-0 border border-[#FFD130]/20">
          <HelpCircle className="w-5 h-5 fill-current" />
        </div>
      );
    }
    const mode = lecture.delivery_mode as string;

    if (mode === "zoom_meeting") {
      return (
        <div className="w-10 h-10 bg-[#F3E8FF] rounded-xl flex items-center justify-center text-(--primary) shrink-0 border border-(--primary)/10">
          <Video className="w-5 h-5" />
        </div>
      );
    }

    if (mode === "physical_session") {
      return (
        <div className="w-10 h-10 bg-[#F0FDF4] rounded-xl flex items-center justify-center text-[#22C55E] shrink-0 border border-[#22C55E]/10">
          <Users className="w-5 h-5" />
        </div>
      );
    }

    switch (lecture.delivery_mode) {
      case "video":
        return (
          <div className="w-10 h-10 bg-(--p-l5) rounded-xl flex items-center justify-center text-(--primary) shrink-0">
            <PlayCircle className="w-5 h-5" />
          </div>
        );
      case "attachment":
        return (
          <div className="w-10 h-10 bg-[#34D399]/10 rounded-xl flex items-center justify-center text-[#34D399] shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 bg-(--bg-l1) rounded-xl flex items-center justify-center text-(--text-muted) shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        );
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "25-01-2026 | 12 pm";
    try {
      const date = new Date(dateString);
      return (
        date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }) +
        " | " +
        date
          .toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
          .toLowerCase()
      );
    } catch {
      return "25-01-2026 | 12 pm";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="bg-white border border-(--border) rounded-2xl p-6 animate-pulse"
          >
            <div className="h-6 w-48 bg-muted rounded mb-4" />
            <div className="h-4 w-32 bg-muted rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (error || sections.length === 0) {
    return (
      <div className="bg-white border border-(--border)/60 rounded-3xl p-10 shadow-xs text-center">
        <p className="text-(--text-muted) font-medium">
          {t("details.recorded.curriculum.module") || "Course Content"}
        </p>
        <p className="text-sm text-(--text-muted) mt-2">
          {sections.length === 0
            ? "No curriculum available yet."
            : "Could not load curriculum right now."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {sections.map((section, index) => {
          const isExpanded = expandedSections.includes(section.id);
          const progress = isEnrolled ? 0 : 0;

          return (
            <div
              key={section.id}
              className="bg-white border border-(--border)/50 rounded-3xl overflow-hidden shadow-xs transition-all"
            >
              {/* Card Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className={cn(
                  "w-full flex items-center justify-between p-6 lg:p-7 hover:bg-(--bg-warm) transition-colors text-start",
                  isExpanded ? "bg-(--bg-warm)/40" : "bg-white",
                )}
              >
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-black text-(--text-d1)">
                    <span className="text-(--text-muted)">
                      {t("details.recorded.curriculum.day") || "Day"}{" "}
                      {index + 1} :
                    </span>
                    <span className="line-clamp-1">{section.title}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] text-(--text-muted) font-bold uppercase tracking-wide">
                    <span>
                      {section.lectures_count}{" "}
                      {t("details.recorded.curriculum.lectures")}
                    </span>
                    <div className="w-1 h-1 rounded-full bg-(--border)" />
                    <span>1h 12min</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {isEnrolled && (
                    <div className="hidden md:flex flex-col items-end gap-1 shrink-0 min-w-24">
                      <div className="w-full h-1.5 bg-(--bg-l1) rounded-full overflow-hidden">
                        <div
                          className="h-full bg-(--primary) rounded-full transition-all duration-1000"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-(--text-muted)">
                        {progress}% {t("details.recorded.curriculum.complete")}
                      </span>
                    </div>
                  )}
                  <div className="p-2.5 border border-(--border)/60 rounded-xl bg-white shadow-xs">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-(--text-d1)" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-(--text-d1)" />
                    )}
                  </div>
                </div>
              </button>

              {/* Card Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-[#FDFDFF]/30 px-3 pb-6 pt-1"
                  >
                    <div className="space-y-1.5">
                      {section.lectures.map((lecture) => {
                        const mode = lecture.delivery_mode as string;
                        const isZoom = mode === "zoom_meeting";
                        const hasAssignment = !!lecture.assignment;
                        const hasAttachment = mode === "attachment";

                        const userCanAccess = lecture.is_preview || isEnrolled;

                        return (
                          <div
                            key={lecture.id}
                            onClick={() => {
                              if (userCanAccess && mode === "video" && lecture.video_url) {
                                setActiveVideoUrl(lecture.video_url);
                              }
                            }}
                            className={cn(
                              "flex items-center justify-between p-4 rounded-2xl transition-all border border-transparent shadow-xs bg-white",
                              userCanAccess && mode === "video"
                                ? "hover:border-(--primary)/20 hover:translate-x-1 cursor-pointer"
                                : userCanAccess 
                                  ? "hover:border-(--primary)/10"
                                  : "opacity-80",
                            )}
                          >
                            <div className="flex items-center gap-4">
                              <div className="shrink-0">{getIcon(lecture)}</div>
                              <div className="flex flex-col">
                                <span
                                  className={cn(
                                    "text-sm font-bold transition-colors line-clamp-1 text-(--text-d1)",
                                    userCanAccess &&
                                      "group-hover/lesson:text-(--primary)",
                                  )}
                                >
                                  {lecture.title}
                                </span>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-3 h-3 text-(--text-muted)" />
                                  <span className="text-[10px] text-(--text-muted) font-bold">
                                    {formatDate(lecture.created_at)}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-4 shrink-0 px-2 text-(--text-muted)">
                              {hasAssignment ? (
                                userCanAccess ? (
                                  <Link
                                    href={`/${locale}/quiz/${lecture.assignment?.id}?courseId=${courseId}`}
                                    className={cn(
                                      "flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors border shadow-xs bg-[#FFFBEB] border-[#FEF3C7] text-[#D97706] hover:bg-[#FEF3C7]",
                                    )}
                                  >
                                    <span className="text-[10px] font-black uppercase tracking-wider">
                                      {t(
                                        "details.recorded.curriculum.startQuiz",
                                      ) || "Start Quiz"}
                                    </span>
                                    <PlayCircle className="w-4 h-4 fill-current opacity-20" />
                                  </Link>
                                ) : (
                                  <div
                                    className={cn(
                                      "flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors border shadow-xs bg-(--bg-warm) border-(--border)/30 text-(--text-muted) cursor-not-allowed",
                                    )}
                                  >
                                    <span className="text-[10px] font-black uppercase tracking-wider">
                                      {t(
                                        "details.recorded.curriculum.startQuiz",
                                      ) || "Start Quiz"}
                                    </span>
                                    <Lock className="w-3.5 h-3.5" />
                                  </div>
                                )
                              ) : isZoom ? (
                                userCanAccess && lecture.zoom_meeting_url?.join_url ? (
                                  <div className="flex flex-col items-end gap-1">
                                    <a
                                      href={lecture.zoom_meeting_url.join_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-2 px-3 py-1.5 bg-(--primary) rounded-lg text-white shadow-xs hover:bg-(--primary-d1) transition-all"
                                    >
                                      <span className="text-[10px] font-black uppercase tracking-wider">
                                        {t("details.recorded.curriculum.zoom") ||
                                          "Join Meeting"}
                                      </span>
                                      <ExternalLink className="w-4 h-4" />
                                    </a>
                                    {lecture.zoom_meeting_url.start_at && (
                                      <span className="text-[9px] font-bold text-(--text-d3) whitespace-nowrap">
                                        {new Date(
                                          lecture.zoom_meeting_url.start_at,
                                        ).toLocaleString(i18n.language, {
                                          month: "short",
                                          day: "numeric",
                                          hour: "2-digit",
                                          minute: "2-digit",
                                        })}
                                      </span>
                                    )}
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5 text-(--text-muted) opacity-40">
                                    <span className="text-[10px] font-black uppercase tracking-wider">
                                      {t("details.recorded.curriculum.zoom") ||
                                        "Zoom Meeting"}
                                    </span>
                                    {userCanAccess ? (
                                      <Video className="w-4 h-4" />
                                    ) : (
                                      <Lock className="w-3.5 h-3.5" />
                                    )}
                                  </div>
                                )
                              ) : mode === "physical_session" ? (
                                <div className="flex items-center gap-1.5 text-[#22C55E] opacity-60">
                                  <span className="text-[10px] font-black uppercase tracking-wider">
                                    {t("details.modes.onsite") ||
                                      "Physical session"}
                                  </span>
                                  <Users className="w-4 h-4" />
                                </div>
                              ) : userCanAccess ? (
                                <PlayCircle
                                  className={cn(
                                    "w-4 h-4 transition-colors",
                                    activeVideoUrl === lecture.video_url
                                      ? "text-(--primary)"
                                      : "opacity-30",
                                  )}
                                />
                              ) : (
                                <Lock className="w-3.5 h-3.5 opacity-30" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* More Modules Button */}
      {paginate && paginate.current_page < paginate.last_page && (
        <button className="w-full py-4 bg-white border border-(--primary) rounded-2xl text-(--primary) font-black text-sm hover:bg-(--primary) hover:text-white transition-all shadow-sm">
          {t("details.recorded.curriculum.moreModules") || "View More Modules"}
        </button>
      )}
    </div>
  );
}

// Help Icon for durations/stats
function Clock({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
