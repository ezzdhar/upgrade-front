"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { quizRepo } from "../api/quiz.repo";
import { QuizSubmitPayload } from "../models/quiz.schema";

export const useQuiz = (quizId: string | number) => {
  return useQuery({
    queryKey: ["quiz", quizId],
    queryFn: () => quizRepo.getAssignmentQuestions(quizId),
    enabled: !!quizId,
  });
};

export const useSubmitQuiz = () => {
  return useMutation({
    mutationFn: (payload: QuizSubmitPayload) => quizRepo.submitAssignment(payload),
  });
};