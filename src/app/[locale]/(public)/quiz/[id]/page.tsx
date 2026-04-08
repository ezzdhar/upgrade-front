"use client";

import { QuizClient } from "@/features/quiz/components/QuizClient";

import { useParams } from "next/navigation";

export default function QuizPage() {
  const params = useParams();
  const id = params?.id as string;
  
  return <QuizClient quizId={id} />;
}
