import { cn } from "@/core/lib/utils";
import { Flag, ArrowRight, ArrowLeft } from "lucide-react";
import { QuizQuestion } from "@/features/quiz/models/quiz.schema";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

interface QuestionCardProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedOptionId: string | number | null;
  isFlagged: boolean;
  onSelectOption: (optionId: string | number) => void;
  onToggleFlag: () => void;
  onNext: () => void;
  onPrev: () => void;
  isLastQuestion: boolean;
}

const optionLabels = ["A", "B", "C", "D", "E", "F"];

export function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  selectedOptionId,
  isFlagged,
  onSelectOption,
  onToggleFlag,
  onNext,
  onPrev,
  isLastQuestion,
}: QuestionCardProps) {
  const { t, i18n } = useTranslation("quiz");
  const isRtl = i18n.language === "ar";

  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
        transition={{ duration: 0.2 }}
        className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden flex flex-col"
      >
        <div className="p-6">
          {/* Question Header */}
          <div className={cn(
            "flex items-center justify-between mb-5",
            isRtl && "flex-row-reverse"
          )}>
            <span className="text-sm font-medium text-[#64748B]">
              {t("progress", { count: questionIndex + 1, total: totalQuestions })}
            </span>
            <button
              onClick={onToggleFlag}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors",
                isFlagged
                  ? "bg-[#FEF9C3] text-[#854D0E] border-transparent"
                  : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F1F5F9]",
                isRtl && "flex-row-reverse"
              )}
            >
              <Flag className={cn("w-4 h-4", isFlagged && "fill-current")} />
              {isFlagged ? t("unflag") : t("flag")}
            </button>
          </div>

          <h2 className={cn("text-xl text-[#1E293B] font-medium mb-6", isRtl && "text-right")}>
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => onSelectOption(option.id)}
                  className={cn(
                    "w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-colors group",
                    isSelected
                      ? "border-[var(--primary)] bg-[var(--primary)]/5"
                      : "border-[#E2E8F0] bg-white hover:border-[var(--primary)]/30 hover:bg-[#F8FAFC]",
                    isRtl ? "text-right flex-row-reverse" : "text-left"
                  )}
                >
                  <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 border-[#CBD5E1] group-hover:border-[var(--primary)]">
                    {isSelected && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />
                    )}
                  </div>
                  <span className="text-sm text-[#475569] leading-relaxed">
                    <span className={cn("font-medium", isRtl ? "ml-2" : "mr-2")}>
                      {optionLabels[idx]}.
                    </span>
                    {option.option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className={cn(
            "flex items-center justify-between pt-6 border-t border-[#E2E8F0]",
            isRtl && "flex-row-reverse"
          )}>
            <button
              onClick={onPrev}
              disabled={questionIndex === 0}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#475569] border border-[#E2E8F0] hover:bg-[#F1F5F9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                isRtl && "flex-row-reverse"
              )}
            >
              <PrevIcon className="w-4 h-4" />
              {t("prev")}
            </button>

            <button
              onClick={onNext}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-colors",
                isLastQuestion
                  ? "bg-[#22C55E] text-white hover:bg-[#16A34A]" // Green for submit
                  : "bg-[var(--primary)] text-white hover:opacity-90",
                isRtl && "flex-row-reverse"
              )}
            >
              {isLastQuestion ? t("submit") : t("next")}
              {!isLastQuestion && <NextIcon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
