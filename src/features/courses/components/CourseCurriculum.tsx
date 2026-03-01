"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  PlayCircle,
  FileText,
  Lock,
  ChevronUp,
  Clock,
  HelpCircle,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: "video" | "doc" | "quiz";
  isPreview?: boolean;
  meetingLink?: string;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

const MODULES_DATA: Module[] = [
  {
    id: "1",
    title: "Module 1 : Introduction to AI & Machine learning",
    lessons: [
      {
        id: "1-1",
        title: "What you're going to get from this course",
        duration: "15 minutes",
        type: "video",
        isPreview: true,
      },
      {
        id: "1-2",
        title: "Downloadable Resources and Tips for Taking the Course",
        duration: "40 minutes",
        type: "doc",
        isPreview: true,
      },
      {
        id: "1-3",
        title: "Understanding the Offset and Appending Items to Lists",
        duration: "18 minutes",
        type: "video",
        isPreview: true,
      },
      {
        id: "1-4",
        title: "DO NOT SKIP - Download and Setup PyCharm for Learning",
        duration: "22 minutes",
        type: "video",
        isPreview: true,
      },
      {
        id: "1-5",
        title: "quiz - Understanding the Offset and Appending Items to Lists",
        duration: "10 minutes",
        type: "quiz",
        isPreview: true,
      },
    ],
  },
  {
    id: "2",
    title: "Module 2 : Introduction to AI & Machine learning",
    lessons: [
      {
        id: "2-1",
        title: "What you're going to get from this course",
        duration: "15 minutes",
        type: "video",
        isPreview: true,
      },
      {
        id: "2-2",
        title: "Downloadable Resources and Tips for Taking the Course",
        duration: "40 minutes",
        type: "doc",
        isPreview: true,
      },
      {
        id: "2-3",
        title: "Understanding the Offset and Appending Items to Lists",
        duration: "18 minutes",
        type: "video",
        isPreview: false,
      },
      {
        id: "2-4",
        title: "DO NOT SKIP - Download and Setup PyCharm for Learning",
        duration: "22 minutes",
        type: "video",
        isPreview: false,
      },
      {
        id: "2-5",
        title: "quiz - Understanding the Offset and Appending Items to Lists",
        duration: "10 minutes",
        type: "quiz",
        isPreview: false,
      },
    ],
  },
  {
    id: "3",
    title: "Module 3 : what we will make by the end of the day",
    lessons: [],
  },
];

interface CourseCurriculumProps {
  showMeetingLinks?: boolean;
}

export function CourseCurriculum({ showMeetingLinks }: CourseCurriculumProps) {
  const { t } = useTranslation("courses");
  const [expandedModules, setExpandedModules] = useState<string[]>(["1"]);

  const toggleModule = (id: string) => {
    setExpandedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "video":
        return <PlayCircle className="w-5 h-5 text-(--text-muted)" />;
      case "doc":
        return <FileText className="w-5 h-5 text-(--text-muted)" />;
      case "quiz":
        return <HelpCircle className="w-5 h-5 text-(--text-muted)" />;
      default:
        return <FileText className="w-5 h-5 text-(--text-muted)" />;
    }
  };

  return (
    <div className="bg-white border border-(--border) rounded-3xl overflow-hidden shadow-sm">
      <div className="p-8 border-b border-(--border) bg-[#FDFDFF]">
        <h2 className="text-2xl font-black text-(--text-d1)">Course Content</h2>
      </div>

      <div className="divide-y divide-(--border)">
        {MODULES_DATA.map((module) => {
          const isExpanded = expandedModules.includes(module.id);
          return (
            <div key={module.id} className="group">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full flex items-center justify-between p-6 hover:bg-(--bg-l1) transition-colors text-start"
              >
                <div className="flex-1 space-y-1">
                  <h3 className="text-lg font-bold text-(--text-d1)">
                    {module.title}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-(--text-muted) font-medium">
                    <span>
                      {module.lessons.length}{" "}
                      {t("recorded.curriculum.lectures")}
                    </span>
                    <span>1h 12min</span>
                    <span className="text-(--primary)">
                      0% {t("recorded.curriculum.complete")}
                    </span>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 ml-4" />
                )}
              </button>

              {isExpanded && module.lessons.length > 0 && (
                <div className="bg-white px-4 pb-4">
                  <div className="space-y-2">
                    {module.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between p-4 rounded-2xl hover:bg-[#F3F0FF] transition-colors group/lesson cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="shrink-0">{getIcon(lesson.type)}</div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-(--text-d1) line-clamp-1">
                              {lesson.title}
                            </span>
                            <div className="flex items-center gap-2 text-[10px] text-(--text-muted) font-bold">
                              <Clock className="w-3 h-3" />
                              {lesson.duration}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {showMeetingLinks ? (
                            <button className="flex items-center gap-2 px-4 py-2 bg-(--bg-warm) border border-(--border) rounded-xl text-xs font-black text-(--text-d1) hover:bg-(--primary) hover:text-white hover:border-(--primary) transition-all">
                              <PlayCircle className="w-4 h-4" />
                              <span>
                                {t("details.recorded.privateLive.joinMeeting")}
                              </span>
                            </button>
                          ) : lesson.isPreview ? (
                            <span className="text-xs font-extrabold text-(--primary) hover:underline uppercase tracking-wider">
                              {t("recorded.curriculum.preview")}
                            </span>
                          ) : (
                            <Lock className="w-4 h-4 text-(--text-muted)" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-6 bg-[#FDFDFF] border-t border-(--border)">
        <button className="w-full py-4 border-2 border-(--border) rounded-2xl text-(--text-d3) font-extrabold hover:bg-white transition-all text-sm">
          8 {t("recorded.curriculum.moreModules")}
        </button>
      </div>
    </div>
  );
}
