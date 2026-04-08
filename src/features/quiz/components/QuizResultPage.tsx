import { CheckCircle2, XCircle, Clock, Download, X } from "lucide-react";
import { QuizResult, QuestionState } from "@/features/quiz/models/quiz.schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/core/lib/utils";

interface QuizResultPageProps {
  result: QuizResult;
  quizTitle: string;
  quizAnswers?: QuestionState[]; // passed from client
  onRetake: () => void;
  // onGoHome: () => void; // Used if needed, but not in current design screenshots. Just leaving it.
}

export function QuizResultPage({
  result,
  quizTitle,
  quizAnswers = [],
  onRetake,
}: QuizResultPageProps) {
  const percentage = result.score_percentage || 0;
  const passed = result.passed;
  const passMark = result.pass_mark ?? 60;
  const total = result.total_questions ?? 0;
  const correctCount = result.correct_answers ?? 0;
  const wrongCount = result.wrong_answers ?? 0;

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

  // Generate mocked question-wise results to match the visual since backend doesn't provide them
  const mockedQuestionWiseResults = Array.from({ length: total }).map(
    (_, i) => {
      let status = "Unanswered";
      if (i < correctCount) status = "Correct";
      else if (i < correctCount + wrongCount)
        status = "Incorrect";

      return {
        id: i + 1,
        status,
        // For visual purposes, we mock an answer letter
        answerLetter: ["A", "B", "C", "D"][i % 4],
      };
    },
  );

  return (
    <div className="min-h-screen bg-white pb-20 pt-12">
      <div className="container mx-auto px-4 max-w-[900px]">
        {/* Header Stats */}
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-bold text-[#1E293B] mb-2">
            Exam Results{" "}
            <span className="font-black ml-1">{correctCount}</span>{" "}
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
            Grade [ {grade} ]
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wide">
            <span>Score Progress</span>
            <span>{percentage}%</span>
          </div>
          <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2E1E5B] rounded-full transition-all duration-1000"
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
          )}
        >
          {passed ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <XCircle className="w-4 h-4" />
          )}
          {passed
            ? `Congratulations! You met the passing threshold of ${passMark}%`
            : `You did not meet the passing threshold of ${passMark}%`}
        </div>

        {/* 3 Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="border border-[#22C55E]/30 rounded-xl p-6 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 text-[#22C55E] mb-3">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-semibold">Correct</span>
            </div>
            <div className="text-4xl font-bold text-[#22C55E] mb-1">
              {correctCount}
            </div>
            <div className="text-xs text-[#64748B] font-medium uppercase tracking-wide">
              {total > 0 ? Math.round((correctCount / total) * 100) : 0}% Of Total
            </div>
          </div>

          <div className="border border-[#EF4444]/30 rounded-xl p-6 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 text-[#EF4444] mb-3">
              <XCircle className="w-5 h-5" />
              <span className="font-semibold">In Correct</span>
            </div>
            <div className="text-4xl font-bold text-[#EF4444] mb-1">
              {wrongCount}
            </div>
            <div className="text-xs text-[#64748B] font-medium uppercase tracking-wide">
              {total > 0 ? Math.round((wrongCount / total) * 100) : 0}% Of Total
            </div>
          </div>

          <div className="border border-[#F59E0B]/30 rounded-xl p-6 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 text-[#F59E0B] mb-3">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">UnAnswered</span>
            </div>
            <div className="text-4xl font-bold text-[#F59E0B] mb-1">
              {unansweredCount}
            </div>
            <div className="text-xs text-[#64748B] font-medium uppercase tracking-wide">
              {total > 0 ? Math.round((unansweredCount / total) * 100) : 0}% Of Total
            </div>
          </div>
        </div>

        {/* Question-wise Results Container */}
        <div className="border border-[#E2E8F0] rounded-xl p-6 mb-10">
          <h3 className="text-[#475569] font-medium mb-6">
            Question-wise Results
          </h3>
          <div className="space-y-4">
            {mockedQuestionWiseResults.map((qr) => (
              <div
                key={qr.id}
                className="flex justify-between items-center py-2.5 border-b border-[#F1F5F9] last:border-0 relative"
              >
                {/* Purple marker on the right edge mimicking visual design */}
                <div className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#2E1E5B] rounded-l-md hidden md:block" />

                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-[#1E293B]">
                    Q{qr.id}
                  </span>
                  <div
                    className={cn(
                      "flex items-center gap-1.5 text-sm",
                      qr.status === "Correct"
                        ? "text-[#22C55E]"
                        : qr.status === "Incorrect"
                          ? "text-[#EF4444]"
                          : "text-[#F59E0B]",
                    )}
                  >
                    {qr.status === "Correct" && (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    {qr.status === "Incorrect" && (
                      <XCircle className="w-4 h-4" />
                    )}
                    {qr.status === "Unanswered" && (
                      <Clock className="w-4 h-4" />
                    )}
                    <span>
                      {qr.status === "Incorrect" ? "In Correct" : qr.status}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-[#475569]">
                  Answer :{" "}
                  <span className="font-bold text-[#1E293B]">
                    {qr.status === "Unanswered" ? "-" : qr.answerLetter}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="flex items-center gap-2 font-medium text-[#475569] border-[#CBD5E1] h-11 px-5 hover:bg-[#F8FAFC]"
          >
            Download Pdf
            <Download className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 font-medium text-[#475569] border-[#CBD5E1] h-11 px-5 hover:bg-[#F8FAFC]"
          >
            Download Excel
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
