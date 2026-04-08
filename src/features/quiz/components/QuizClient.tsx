"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useQuiz, useSubmitQuiz } from "@/features/quiz/hooks/useQuiz";
import { QuestionCard } from "@/features/quiz/components/QuestionCard";
import { QuestionNavigator } from "@/features/quiz/components/QuestionNavigator";
import { SubmitConfirmDialog } from "@/features/quiz/components/SubmitConfirmDialog";
import { QuizResultPage } from "@/features/quiz/components/QuizResultPage";
import { QuestionState, QuizQuestion, QuizResult } from "@/features/quiz/models/quiz.schema";
import { Clock, Loader2 } from "lucide-react";

export function QuizClient({ quizId }: { quizId: string | number }) {
  const { data: quiz, isLoading, error } = useQuiz(quizId);
  const { mutate: submitQuiz, isPending: isSubmitting } = useSubmitQuiz();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionStates, setQuestionStates] = useState<QuestionState[]>([]);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);
  const [quizResult, setQuizResult] = useState<any>(null);

  // Initialize state when quiz loads
  useEffect(() => {
    if (quiz) {
      setQuestionStates(
        quiz.questions.map((q: QuizQuestion) => ({
          questionId: q.id,
          selectedOptionId: null,
          status: "unanswered",
        })),
      );
    }
  }, [quiz]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--primary)]" />
        <p className="text-[var(--text-muted)] font-medium">Loading quiz...</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <p className="text-red-500 font-medium">Failed to load quiz.</p>
      </div>
    );
  }

  if (quizResult) {
    return (
      <QuizResultPage
        result={quizResult}
        quizTitle={quiz.title}
        quizAnswers={questionStates}
        onRetake={() => {
          setQuizResult(null);
          setCurrentQuestionIndex(0);
          setQuestionStates(
            quiz.questions.map((q: QuizQuestion) => ({
              questionId: q.id,
              selectedOptionId: null,
              status: "unanswered",
            })),
          );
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
  const flaggedCount = questionStates.filter(
    (s) => s.status === "flagged",
  ).length;
  const progressPercentage = Math.round((answeredCount / totalQuestions) * 100);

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
    if (!quiz) return;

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
      <div className="container mx-auto px-4 lg:px-6 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-[44px] font-bold text-[#201042] leading-[1.2]">
            Test Your Knowledge
            <br />
            .Build Your Confidence
          </h1>
          <p className="text-[#64748B] text-base md:text-lg max-w-lg leading-relaxed">
            Challenge yourself with interactive quizzes designed to reinforce
            learning, track your progress, and prepare you for real-world
            engineering tasks.
          </p>
        </div>
        <div className="flex-1 flex justify-center shadow-none md:justify-end">
          <div className="relative w-full max-w-[584px] aspect-[584/456]">
            <Image
              src="/images/quize.svg"
              alt="Quiz Graphic"
              fill
              className="object-contain drop-shadow-sm"
              priority
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6">
        {/* Metadata Section */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1E293B]">
                Computer Science Fundamentals
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                Data Structures & Algorithms
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-sm font-medium text-[#64748B]">
                Time Remaining
              </span>
              <div className="flex items-center gap-1.5 font-bold text-[#1E293B]">
                <Clock className="w-4 h-4" />
                <span>12:32</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
              <span>
                Progress: {answeredCount} of {totalQuestions} answered
              </span>
              <span>{progressPercentage}% complete</span>
            </div>
            <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPercentage}%`,
                  background: "var(--primary)" /* #41337a */,
                }}
              />
            </div>
          </div>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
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
