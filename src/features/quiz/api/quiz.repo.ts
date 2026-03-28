import { apiClient } from "@/core/api/api-client";
import { Quiz, QuizResult, QuizSubmitPayload } from "../models/quiz.schema";

// Mock quiz data for development - replace with real API calls
const mockQuiz: Quiz = {
  id: 1,
  title: "Web Development Fundamentals Quiz",
  description: "Test your knowledge of web development basics",
  duration_minutes: 30,
  questions: Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    text: `Question ${i + 1}: ${
      [
        "What does HTML stand for?",
        "Which CSS property controls text size?",
        "What is the purpose of JavaScript?",
        "What is a REST API?",
        "What does DOM stand for?",
        "Which HTTP method is used to retrieve data?",
        "What is the box model in CSS?",
        "What is a closure in JavaScript?",
        "What is the difference between == and ===?",
        "What is async/await in JavaScript?",
        "What is a React component?",
        "What is state management?",
        "What is the virtual DOM?",
        "What are CSS flexbox and grid?",
        "What is a promise in JavaScript?",
        "What is TypeScript?",
        "What is an API endpoint?",
        "What is JSON?",
        "What is version control?",
        "What is responsive design?",
        "What is a callback function?",
        "What is the event loop?",
        "What is semantic HTML?",
        "What is CORS?",
        "What is webpack?",
      ][i]
    }`,
    options: [
      { id: (i + 1) * 10 + 1, text: "Option A - First answer choice" },
      { id: (i + 1) * 10 + 2, text: "Option B - Second answer choice" },
      { id: (i + 1) * 10 + 3, text: "Option C - Third answer choice" },
      { id: (i + 1) * 10 + 4, text: "Option D - Fourth answer choice" },
    ],
  })),
};

export const quizRepo = {
  getQuiz: async (quizId: number): Promise<Quiz> => {
    // TODO: Replace with real API call
    // return apiClient<Quiz>({ endpoint: `/quizzes/${quizId}`, method: "GET" });
    await new Promise((r) => setTimeout(r, 500));
    return mockQuiz;
  },

  submitQuiz: async (payload: QuizSubmitPayload): Promise<QuizResult> => {
    // TODO: Replace with real API call
    // return apiClient<QuizResult>({ endpoint: `/quizzes/submit`, method: "POST", body: payload });
    await new Promise((r) => setTimeout(r, 800));
    const answered = payload.answers.length;
    const correct = Math.floor(answered * 0.72);
    return {
      total_questions: 25,
      correct_answers: correct,
      wrong_answers: answered - correct,
      score_percentage: Math.round((correct / 25) * 100),
      passed: correct >= 17,
      pass_mark: 68,
    };
  },
};
