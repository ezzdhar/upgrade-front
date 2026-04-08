import { apiClient } from "@/core/api/api-client";
import { Quiz, QuizResult, QuizSubmitPayload } from "../models/quiz.schema";

export const quizRepo = {
  getAssignmentQuestions: async (assignmentId: string | number): Promise<Quiz> => {
    const response = await apiClient<any>({
      endpoint: `/courses/assignment/questions/${assignmentId}`,
      method: "GET",
    });
    
    // Normalize response to match our Quiz schema
    // The API returns { success: true, status: 200, message: "...", data: [...] }
    // but the Quiz schema expects { id, title, questions: [...] }
    // We'll wrap the data array into our schema
    return {
      id: Number(assignmentId),
      title: "Assignment Quiz", // Default title if not provided by API
      questions: response.data.map((q: any) => ({
        id: q.id,
        question: q.question,
        options: q.options || []
      }))
    };
  },

  submitAssignment: async (payload: QuizSubmitPayload): Promise<QuizResult> => {
    const formData = new FormData();
    formData.append("assignment", payload.assignmentId.toString());

    payload.answers.forEach((answer, index) => {
      formData.append(`answers[${index}][question_id]`, answer.questionId.toString());
      formData.append(`answers[${index}][answer]`, answer.answer.toString());
    });

    const response = await apiClient<QuizResult>({
      endpoint: "/courses/assignment/submit",
      method: "POST",
      body: formData,
      // Let the browser set the content-type for multipart/form-data with boundary
      headers: {},
    });

    return response.data;
  },
};
