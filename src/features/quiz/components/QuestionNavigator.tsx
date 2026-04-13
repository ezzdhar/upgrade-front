import React from "react";
import { cn } from "@/core/lib/utils";
import { CheckCircle2, Flag } from "lucide-react";
import { QuestionState } from "@/features/quiz/models/quiz.schema";
import { useTranslation } from "@/core/i18n/hooks";

interface QuestionNavigatorProps {
  totalQuestions: number;
  questionStates: QuestionState[];
  currentQuestion: number;
  onNavigate: (index: number) => void;
  answeredCount: number;
}

export function QuestionNavigator({
  totalQuestions,
  questionStates,
  currentQuestion,
  onNavigate,
  answeredCount,
}: QuestionNavigatorProps) {
  const { t, i18n } = useTranslation("quiz");
  const isRtl = i18n.language === "ar";

  const flaggedCount = questionStates.filter(
    (s) => s.status === "flagged",
  ).length;
  const unansweredCount = totalQuestions - answeredCount - flaggedCount;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm">
      <h3 className={cn("text-base font-bold text-[#1E293B] mb-5", isRtl && "text-right")}>
        {t("questions")}
      </h3>

      {/* Question Grid */}
      <div className="grid grid-cols-5 gap-3 mb-8">
        {Array.from({ length: totalQuestions }, (_, i) => {
          const state = questionStates[i];
          const status = state?.status ?? "unanswered";
          const isCurrent = i === currentQuestion;

          return (
            <button
              key={i}
              onClick={() => onNavigate(i)}
              className={cn(
                "w-full aspect-square rounded-lg flex flex-col items-center justify-center transition-all relative overflow-hidden",
                {
                  // Answered: light green
                  "bg-[#DCFCE7] text-[#166534]": status === "answered",
                  // Flagged: light yellow
                  "bg-[#FEF9C3] text-[#854D0E]": status === "flagged",
                  // Unanswered: light gray
                  "bg-[#F1F5F9] text-[#475569]": status === "unanswered",
                  // Current highlighting
                  "ring-2 ring-offset-2 ring-[var(--primary)]": isCurrent,
                },
              )}
            >
              <span className="text-[15px] font-semibold">{i + 1}</span>
              {status === "answered" && (
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5" />
              )}
              {status === "flagged" && <Flag className="w-3.5 h-3.5 mt-0.5" />}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="space-y-3">
        <div className={cn("flex items-center gap-3", isRtl && "flex-row-reverse")}>
          <div className="w-4 h-4 rounded bg-[#DCFCE7]" />
          <span className="text-sm font-medium text-[#64748B]">
            {t("legend.answered")} [{answeredCount}]
          </span>
        </div>
        <div className={cn("flex items-center gap-3", isRtl && "flex-row-reverse")}>
          <div className="w-4 h-4 rounded bg-[#FEF9C3]" />
          <span className="text-sm font-medium text-[#64748B]">
            {t("legend.flagged")} [{flaggedCount}]
          </span>
        </div>
        <div className={cn("flex items-center gap-3", isRtl && "flex-row-reverse")}>
          <div className="w-4 h-4 rounded bg-[#F1F5F9]" />
          <span className="text-sm font-medium text-[#64748B]">
            {t("legend.unanswered")} [{unansweredCount}]
          </span>
        </div>
      </div>
    </div>
  );
}
