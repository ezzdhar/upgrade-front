import { useQuery } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import { quizRepo } from "../api/quiz.repo";
import { QuizSubmitPayload } from "../models/quiz.schema";

export const useQuiz = (quizId: number) => {
  return useQuery({
    queryKey: ["quiz", quizId],
    queryFn: () => quizRepo.getQuiz(quizId),
  });
};

export const useSubmitQuiz = () => {
  return useMutation({
    mutationFn: (payload: QuizSubmitPayload) => quizRepo.submitQuiz(payload),
  });
};
