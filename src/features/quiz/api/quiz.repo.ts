/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiClient } from "@/core/api/api-client";
import { Quiz, QuizResult, QuizSubmitPayload } from "../models/quiz.schema";

export const quizRepo = {
  getAssignmentQuestions: async (
    assignmentId: string | number,
  ): Promise<Quiz> => {
    const response = await apiClient<any>({
      endpoint: `/courses/assignment/questions/${assignmentId}`,
      method: "GET",
    });

    // The API returns the array directly inside result.data (handled by apiClient)
    // If it's an object with meta and questions, we should adjust.
    // For now, assuming questions array:
    const questionsData = Array.isArray(response)
      ? response
      : response?.questions || [];
    const title = response?.title || "Assignment Quiz";
    const sub_title = response?.sub_title || "";

    return {
      id: Number(assignmentId),
      title,
      sub_title,
      questions: questionsData.map((q: any) => ({
        id: q.id,
        question: q.question,
        options: [
          { id: "option_1", option: q.option_1 },
          { id: "option_2", option: q.option_2 },
          { id: "option_3", option: q.option_3 },
          { id: "option_4", option: q.option_4 },
        ].filter((opt) => !!opt.option),
        correctAnswer: q.answer,
      })),
    };
  },

  submitAssignment: async (payload: QuizSubmitPayload): Promise<QuizResult> => {
    const formData = new FormData();
    formData.append("assignment", payload.assignmentId.toString());

    payload.answers.forEach((answer, index) => {
      // Correct alignment with PHP array syntax for multipart/form-data
      formData.append(
        `answers[${index}][question_id]`,
        answer.questionId.toString(),
      );
      formData.append(`answers[${index}][answer]`, answer.answer.toString());
    });

    return await apiClient<QuizResult>({
      endpoint: "/courses/assignment/submit",
      method: "POST",
      body: formData,
      headers: {}, // Browser handles boundary
    });
  },
};
