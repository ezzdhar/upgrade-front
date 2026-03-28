import { z } from "zod";

export const quizOptionSchema = z.object({
  id: z.number(),
  text: z.string(),
});

export const quizQuestionSchema = z.object({
  id: z.number(),
  text: z.string(),
  options: z.array(quizOptionSchema),
});

export const quizSchema = z.object({
  id: z.number(),
  title: z.string(),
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
  selectedOptionId: number | null;
  status: QuestionStatus;
}

export interface QuizSubmitPayload {
  quiz_id: number;
  answers: { question_id: number; option_id: number }[];
}

export const quizResultSchema = z.object({
  total_questions: z.number(),
  correct_answers: z.number(),
  wrong_answers: z.number(),
  score_percentage: z.number(),
  passed: z.boolean(),
  pass_mark: z.number().optional(),
});

export type QuizResult = z.infer<typeof quizResultSchema>;
