import { z } from "zod";

export const FAQSchema = z.object({
  id: z.number(),
  question: z.string(),
  answer: z.string(),
});

export type FAQ = z.infer<typeof FAQSchema>;

export interface FAQResponse {
  data: FAQ[];
  paginate: {
    per_page: number;
    current_page: number;
    last_page: number;
    total: number;
  };
}
