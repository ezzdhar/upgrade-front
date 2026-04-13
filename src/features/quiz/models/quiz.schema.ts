import { z } from "zod";

export const quizOptionSchema = z.object({
  id: z.string().or(z.number()),
  option: z.string(),
});

export const quizQuestionSchema = z.object({
  id: z.number(),
  question: z.string(),
  options: z.array(quizOptionSchema),
  correctAnswer: z.string().optional(),
});

export const quizSchema = z.object({
  id: z.number(),
  title: z.string(),
  sub_title: z.string().optional(),
  description: z.string().optional(),
  duration_minutes: z.number().optional(),
  questions: z.array(quizQuestionSchema),
});

export type QuizOption = z.infer<typeof quizOptionSchema>;
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type Quiz = z.infer<typeof quizSchema>;

// Frontend-only state for each question
export type QuestionStatus = "unanswered" | "answered" | "flagged";

export interface QuestionState {
  questionId: number;
  selectedOptionId: string | number | null;
  status: QuestionStatus;
}

export interface QuizSubmitPayload {
  assignmentId: string | number;
  answers: { questionId: number; answer: string | number }[];
}

export const quizResultSchema = z.object({
  total_questions: z.number().optional(),
  correct_answers: z.number().optional(),
  incorrect_answers: z.number().optional(),
  score_percentage: z.number().optional(),
  passed: z.boolean().optional(),
  message: z.string().optional(),
  pass_mark: z.number().optional(),
});

export type QuizResult = z.infer<typeof quizResultSchema>;
