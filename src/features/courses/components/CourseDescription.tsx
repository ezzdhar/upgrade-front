"use client";

import React, { useState } from "react";
import {
  Check,
  Users,
  Clock,
  FileText,
  Megaphone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

export function CourseDescription() {
  const { t } = useTranslation("courses");
  const [isExpanded, setIsExpanded] = useState(false);

  const learningOutcomes = [
    t("content.whatYouWillLearn"),
    "Understand AI agents and the underlying technology",
    "Understand key Artificial Intelligence concepts and build a solid foundation",
    "How to build AI agents",
    "How to skyrocket productivity using AI agents",
    "Acquire an understanding of different AI agent types",
    "Understand why AI agent architecture is essential for building effective systems",
  ];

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
              "text-(--text-d3) leading-relaxed space-y-4 overflow-hidden transition-all duration-300",
              !isExpanded && "max-h-[160px]",
            )}
          >
            <p>
              Do you want to learn the fundamentals of AI agents to boost your
              career?
            </p>
            <p>
              Ready to master AI agents—and position yourself at the forefront
              of the next big shift in the digital world?
            </p>
            <p>Here&apos;s what you will accomplish by taking this course:</p>
            <ol className="list-decimal list-inside space-y-2 ml-4 mb-4">
              <li>
                Understand the business value of AI agents and agentic AI.
              </li>
              <li>
                Build powerful AI agent systems that achieve your business
                goals.
              </li>
              <li>
                Lead the adoption of this transformative AI technology in your
                company
              </li>
            </ol>
            <p>
              Today, AI agents are the most exciting trend in the business
              world. The notion of virtual employees is becoming a reality as
              companies look for ways to automate complex tasks and improve
              efficiency.
            </p>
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
        <div className="bg-white border border-(--border) rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-(--text-d1) mb-6">
            {t("details.content.whatYouWillLearn")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {learningOutcomes.slice(1).map((outcome, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-(--primary) mt-0.5 shrink-0" />
                <span className="text-(--text-d3) leading-snug">{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        {/* This Course Includes Box */}
        <div className="bg-white border border-(--border) rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-(--text-d1) mb-8">
            {t("details.content.thisCourseIncludes")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-y-8 gap-x-16">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-(--bg-l1) rounded-xl">
                <Users className="w-6 h-6 text-(--text-d3)" />
              </div>
              <span className="text-lg font-medium text-(--text-d2)">
                500 {t("details.content.stats.student")}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-(--bg-l1) rounded-xl">
                <Clock className="w-6 h-6 text-(--text-d3)" />
              </div>
              <span className="text-lg font-medium text-(--text-d2)">
                {t("details.content.stats.time")}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-(--bg-l1) rounded-xl">
                <FileText className="w-6 h-6 text-(--text-d3)" />
              </div>
              <span className="text-lg font-medium text-(--text-d2)">
                12 {t("details.content.stats.doc")}
              </span>
            </div>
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
