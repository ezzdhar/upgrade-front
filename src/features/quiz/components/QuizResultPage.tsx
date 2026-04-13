import { CheckCircle2, XCircle, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { QuizResult, QuestionState, QuizQuestion } from "@/features/quiz/models/quiz.schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import Link from "next/link";

interface QuizResultPageProps {
  result: QuizResult;
  quizTitle: string;
  quizAnswers?: QuestionState[]; // passed from client
  questions?: QuizQuestion[]; // passed from client
  courseId?: string | null;
  onRetake: () => void;
}

export function QuizResultPage({
  result,
  quizTitle,
  quizAnswers = [],
  questions = [],
  courseId,
  onRetake,
}: QuizResultPageProps) {
  const { t, i18n } = useTranslation("quiz");
  const isRtl = i18n.language === "ar";

  const correctCount = result.correct_answers ?? 0;
  const wrongCount = result.incorrect_answers ?? 0;
  const total = questions.length;
  const passMark = 60; // Assume 60% as threshold if not provided
  
  const percentage = result.score_percentage ?? (total > 0 ? Math.round((correctCount / total) * 100) : 0);
  const passed = result.passed ?? (percentage >= passMark);

  // Grade mapping
  const grade =
    percentage >= 90
      ? "A"
      : percentage >= 80
        ? "B"
        : percentage >= 70
          ? "C"
          : percentage >= 60
            ? "D"
            : "F";

  const unansweredCount = total - (correctCount + wrongCount);

  // Generate question-wise results based on real interaction
  const questionResults = questions.map((q, i) => {
    const userState = quizAnswers.find((s) => s.questionId === q.id);
    const isAnswered = !!userState?.selectedOptionId;
    const isCorrect = userState?.selectedOptionId === q.correctAnswer;
    
    let status = t("result.unanswered");
    if (isAnswered) {
      status = isCorrect ? t("result.correct") : t("result.incorrect");
    }

    const optionLetterMap: Record<string, string> = {
      "option_1": "A",
      "option_2": "B",
      "option_3": "C",
      "option_4": "D"
    };

    return {
      id: i + 1,
      status,
      answerLetter: userState?.selectedOptionId ? optionLetterMap[userState.selectedOptionId as string] || "?" : "-",
      isCorrect,
      rawStatus: isAnswered ? (isCorrect ? "Correct" : "Incorrect") : "Unanswered"
    };
  });

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-white pb-20 pt-12">
      <div className="container mx-auto px-4 max-w-[900px]">
        {/* Header Stats */}
        <div className="flex flex-col items-center mb-8">
          <h1 className={cn("text-3xl font-bold text-[#1E293B] mb-2 flex items-center gap-2", isRtl && "flex-row-reverse")}>
            {t("result.title")}{" "}
            <span className="font-black">{correctCount}</span>{" "}
            <span className="text-[#64748B] text-2xl font-medium">
              / {total}
            </span>
          </h1>
          <div className="text-[64px] font-bold text-[#1E293B] leading-none mb-4">
            {percentage}%
          </div>
          <div
            className={cn(
              "px-4 py-1.5 rounded text-sm font-bold tracking-widest",
              passed
                ? "bg-[#DCFCE7] text-[#166534]"
                : "bg-[#FEF2F2] text-[#B91C1C]",
            )}
          >
            {t("quiz.grade", { defaultValue: "Grade" })} [ {grade} ]
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className={cn(
            "flex justify-between text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wide",
            isRtl && "flex-row-reverse"
          )}>
            <span>{t("result.scoreProgress")}</span>
            <span>{percentage}%</span>
          </div>
          <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full bg-[#2E1E5B] rounded-full transition-all duration-1000",
                isRtl && "origin-right"
              )}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Pass/Fail Banner */}
        <div
          className={cn(
            "flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium mb-10 text-center px-4",
            passed
              ? "bg-[#F0FDF4] text-[#166534]"
              : "bg-[#FEF2F2] text-[#B91C1C]",
            isRtl && "flex-row-reverse"
          )}
        >
          {passed ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <XCircle className="w-4 h-4" />
          )}
          {passed
            ? t("result.passMessage", { passMark })
            : t("result.failMessage", { passMark })}
        </div>

        {/* 3 Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="border border-[#22C55E]/30 rounded-xl p-6 flex flex-col items-center text-center">
            <div className={cn("flex items-center gap-2 text-[#22C55E] mb-3", isRtl && "flex-row-reverse")}>
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-semibold">{t("result.correct")}</span>
            </div>
            <div className="text-4xl font-bold text-[#22C55E] mb-1">
              {correctCount}
            </div>
            <div className="text-xs text-[#64748B] font-medium uppercase tracking-wide">
              {total > 0 ? Math.round((correctCount / total) * 100) : 0}% {t("result.ofTotal")}
            </div>
          </div>

          <div className="border border-[#EF4444]/30 rounded-xl p-6 flex flex-col items-center text-center">
            <div className={cn("flex items-center gap-2 text-[#EF4444] mb-3", isRtl && "flex-row-reverse")}>
              <XCircle className="w-5 h-5" />
              <span className="font-semibold">{t("result.incorrect")}</span>
            </div>
            <div className="text-4xl font-bold text-[#EF4444] mb-1">
              {wrongCount}
            </div>
            <div className="text-xs text-[#64748B] font-medium uppercase tracking-wide">
              {total > 0 ? Math.round((wrongCount / total) * 100) : 0}% {t("result.ofTotal")}
            </div>
          </div>

          <div className="border border-[#F59E0B]/30 rounded-xl p-6 flex flex-col items-center text-center">
            <div className={cn("flex items-center gap-2 text-[#F59E0B] mb-3", isRtl && "flex-row-reverse")}>
              <Clock className="w-5 h-5" />
              <span className="font-semibold">{t("result.unanswered")}</span>
            </div>
            <div className="text-4xl font-bold text-[#F59E0B] mb-1">
              {unansweredCount}
            </div>
            <div className="text-xs text-[#64748B] font-medium uppercase tracking-wide">
              {total > 0 ? Math.round((unansweredCount / total) * 100) : 0}% {t("result.ofTotal")}
            </div>
          </div>
        </div>

        {/* Question-wise Results Container */}
        <div className="border border-[#E2E8F0] rounded-xl p-6 mb-10">
          <h3 className={cn("text-[#475569] font-medium mb-6", isRtl && "text-right")}>
            {t("result.questionWise")}
          </h3>
          <div className="space-y-4">
            {questionResults.map((qr) => (
              <div
                key={qr.id}
                className={cn(
                  "flex justify-between items-center py-2.5 border-b border-[#F1F5F9] last:border-0 relative",
                  isRtl ? "pl-4 text-right flex-row-reverse" : "pr-4"
                )}
              >
                {/* Purple marker visual design */}
                <div className={cn(
                  "absolute top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#2E1E5B] hidden md:block",
                  isRtl ? "left-0 rounded-r-md" : "right-0 rounded-l-md"
                )} />

                <div className={cn("flex items-center gap-4", isRtl && "flex-row-reverse")}>
                  <span className="text-sm font-bold text-[#1E293B]">
                    Q{qr.id}
                  </span>
                  <div
                    className={cn(
                      "flex items-center gap-1.5 text-sm",
                      isRtl && "flex-row-reverse",
                      qr.rawStatus === "Correct"
                        ? "text-[#22C55E]"
                        : qr.rawStatus === "Incorrect"
                          ? "text-[#EF4444]"
                          : "text-[#F59E0B]",
                    )}
                  >
                    {qr.rawStatus === "Correct" && (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    {qr.rawStatus === "Incorrect" && (
                      <XCircle className="w-4 h-4" />
                    )}
                    {qr.rawStatus === "Unanswered" && (
                      <Clock className="w-4 h-4" />
                    )}
                    <span>
                      {qr.status}
                    </span>
                  </div>
                </div>
                <div className={cn("text-sm text-[#475569]", isRtl && "flex flex-row-reverse gap-1")}>
                  {t("result.answer")} :{" "}
                  <span className="font-bold text-[#1E293B]">
                    {qr.rawStatus === "Unanswered" ? "-" : qr.answerLetter}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className={cn("flex gap-4", isRtl && "flex-row-reverse")}>
          <Link href={`/courses/${courseId}`}>
            <Button
              variant="outline"
              className={cn(
                "flex items-center gap-2 font-medium text-[#475569] border-[#CBD5E1] h-11 px-5 hover:bg-[#F8FAFC]",
                isRtl && "flex-row-reverse"
              )}
            >
              <BackIcon className="w-4 h-4" />
              {t("result.backToCourse")}
            </Button>
          </Link>
          <Button
            onClick={onRetake}
            className="font-medium bg-[var(--primary)] text-white h-11 px-8 hover:opacity-90"
          >
            {t("quiz.retake", { defaultValue: "Retake Exam" })}
          </Button>
        </div>
      </div>
    </div>
  );
}
