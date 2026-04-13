import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useQuiz, useSubmitQuiz } from "@/features/quiz/hooks/useQuiz";
import { QuestionCard } from "@/features/quiz/components/QuestionCard";
import { QuestionNavigator } from "@/features/quiz/components/QuestionNavigator";
import { SubmitConfirmDialog } from "@/features/quiz/components/SubmitConfirmDialog";
import { QuizResultPage } from "@/features/quiz/components/QuizResultPage";
import {
  QuestionState,
  QuizQuestion,
  QuizResult,
  Quiz,
} from "@/features/quiz/models/quiz.schema";
import { Clock, Loader2 } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useSearchParams } from "next/navigation";
import { cn } from "@/core/lib/utils";

/**
 * QuizContent manages the state and logic for a specific quiz instance.
 * By using a 'key={quiz.id}' when rendering this component, we ensure that
 * its local state is reset correctly when the quiz changes, avoiding
 * cascading render warnings from useEffect.
 */
function QuizContent({
  quiz,
  quizId,
  courseId,
}: {
  quiz: Quiz;
  quizId: string | number;
  courseId: string | null;
}) {
  const { t, i18n } = useTranslation("quiz");
  const { mutate: submitQuiz, isPending: isSubmitting } = useSubmitQuiz();
  const isRtl = i18n.language === "ar";

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionStates, setQuestionStates] = useState<QuestionState[]>(() =>
    quiz.questions.map((q) => ({
      questionId: q.id,
      selectedOptionId: null,
      status: "unanswered",
    })),
  );
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  // Timer State (initialised from quiz duration)
  const [timeLeft, setTimeLeft] = useState<number | null>(() =>
    quiz.duration_minutes ? quiz.duration_minutes * 60 : null,
  );

  // Countdown Logic
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || quizResult) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, quizResult]);

  // Format time MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (quizResult) {
    return (
      <QuizResultPage
        result={quizResult}
        quizTitle={quiz.title}
        quizAnswers={questionStates}
        questions={quiz.questions}
        courseId={courseId}
        onRetake={() => {
          setQuizResult(null);
          setCurrentQuestionIndex(0);
          setQuestionStates(
            quiz.questions.map((q) => ({
              questionId: q.id,
              selectedOptionId: null,
              status: "unanswered",
            })),
          );
          if (quiz.duration_minutes) {
            setTimeLeft(quiz.duration_minutes * 60);
          }
        }}
      />
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const currentState = questionStates[currentQuestionIndex];
  const totalQuestions = quiz.questions.length;
  const answeredCount = questionStates.filter(
    (s) => s.selectedOptionId !== null,
  ).length;
  const progressPercentage =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  const handleSelectOption = (optionId: string | number) => {
    setQuestionStates((prev) =>
      prev.map((state, idx) =>
        idx === currentQuestionIndex
          ? {
              ...state,
              selectedOptionId: optionId,
              status: state.status === "flagged" ? "flagged" : "answered",
            }
          : state,
      ),
    );
  };

  const handleToggleFlag = () => {
    setQuestionStates((prev) =>
      prev.map((state, idx) => {
        if (idx !== currentQuestionIndex) return state;
        const isCurrentlyFlagged = state.status === "flagged";
        return {
          ...state,
          status: isCurrentlyFlagged
            ? state.selectedOptionId
              ? "answered"
              : "unanswered"
            : "flagged",
        };
      }),
    );
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitConfirm = () => {
    submitQuiz(
      {
        assignmentId: quizId,
        answers: questionStates
          .filter((s) => s.selectedOptionId !== null)
          .map((s) => ({
            questionId: s.questionId,
            answer: s.selectedOptionId!,
          })),
      },
      {
        onSuccess: (result: QuizResult) => {
          setQuizResult(result);
          setIsSubmitDialogOpen(false);
        },
      },
    );
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Section */}
      <div
        className={cn(
          "container mx-auto px-4 lg:px-6 py-12 flex flex-col items-center gap-8",
          isRtl ? "md:flex-row-reverse" : "md:flex-row",
        )}
      >
        <div
          className={cn("flex-1 space-y-6", isRtl ? "text-right" : "text-left")}
        >
          <h1 className="text-3xl md:text-[44px] font-bold text-[#201042] leading-[1.2]">
            {t("hero.title")}
          </h1>
          <p className="text-[#64748B] text-base md:text-lg max-w-lg leading-relaxed">
            {t("hero.subtitle")}
          </p>
        </div>
        <div className="flex-1 flex justify-center shadow-none md:justify-end">
          <div className="relative w-full max-w-[584px] aspect-[584/456]">
            <Image
              src="/images/quiz.svg"
              alt="Quiz Graphic"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6">
        {/* Metadata Section */}
        <div className="mb-10">
          <div
            className={cn(
              "flex flex-col md:items-end justify-between gap-4 mb-5",
              isRtl ? "md:flex-row-reverse" : "md:flex-row",
            )}
          >
            <div className={isRtl ? "text-right" : "text-left"}>
              <h2 className="text-xl md:text-2xl font-bold text-[#1E293B]">
                {quiz.title}
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                {quiz.sub_title || t("subTitle")}
              </p>
            </div>
            <div
              className={cn(
                "flex flex-col gap-1.5",
                isRtl ? "md:items-end" : "md:items-end",
              )}
            >
              <span className="text-sm font-medium text-[#64748B]">
                {t("timeRemaining")}
              </span>
              <div className="flex items-center gap-1.5 font-bold text-[#1E293B]">
                <Clock className="w-4 h-4" />
                <span className="tabular-nums">
                  {timeLeft !== null ? formatTime(timeLeft) : "--:--"}
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <div
              className={cn(
                "flex items-center justify-between text-xs font-medium text-[#64748B]",
                isRtl && "flex-row-reverse",
              )}
            >
              <span>
                {t("progress", { count: answeredCount, total: totalQuestions })}
              </span>
              <span>{t("complete", { percent: progressPercentage })}</span>
            </div>
            <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  isRtl && "scale-x-[-1] origin-right",
                )}
                style={{
                  width: `${progressPercentage}%`,
                  background: "var(--primary)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Layout */}
        <div
          className={cn(
            "flex flex-col gap-6 items-start",
            isRtl ? "lg:flex-row-reverse" : "lg:flex-row",
          )}
        >
          {/* Sidebar Area: Navigator */}
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0">
            <QuestionNavigator
              totalQuestions={totalQuestions}
              questionStates={questionStates}
              currentQuestion={currentQuestionIndex}
              answeredCount={answeredCount}
              onNavigate={setCurrentQuestionIndex}
            />
          </div>

          {/* Main Question Area */}
          <div className="flex-1 w-full relative">
            {currentQuestion && currentState && (
              <QuestionCard
                question={currentQuestion}
                questionIndex={currentQuestionIndex}
                totalQuestions={totalQuestions}
                selectedOptionId={currentState.selectedOptionId}
                isFlagged={currentState.status === "flagged"}
                onSelectOption={handleSelectOption}
                onToggleFlag={handleToggleFlag}
                onNext={
                  currentQuestionIndex === totalQuestions - 1
                    ? () => setIsSubmitDialogOpen(true)
                    : handleNext
                }
                onPrev={handlePrev}
                isLastQuestion={currentQuestionIndex === totalQuestions - 1}
              />
            )}
          </div>
        </div>
      </div>

      <SubmitConfirmDialog
        isOpen={isSubmitDialogOpen}
        totalQuestions={totalQuestions}
        answeredCount={answeredCount}
        isSubmitting={isSubmitting}
        onConfirm={handleSubmitConfirm}
        onCancel={() => setIsSubmitDialogOpen(false)}
      />
    </div>
  );
}

export function QuizClient({ quizId }: { quizId: string | number }) {
  const { data: quiz, isLoading, error } = useQuiz(quizId);
  const { t } = useTranslation("quiz");
  const searchParams = useSearchParams();
  const courseId = searchParams.get("courseId");

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4 text-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--primary)]" />
        <p className="text-[var(--text-muted)] font-medium">{t("loading")}</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4 text-center">
        <p className="text-red-500 font-medium">{t("error")}</p>
      </div>
    );
  }

  return <QuizContent key={quiz.id} quiz={quiz} quizId={quizId} courseId={courseId} />;
}
