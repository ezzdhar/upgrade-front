import { z } from "zod";

/**
 * Static Content Schema (for /api/v1/data)
 * Note: The API returns an array containing one object with these fields.
 */
export const StaticContentSchema = z.object({
  about_us: z.string().optional(),
  shipping_returns: z.string().optional(),
  privacy_policy: z.string().optional(),
  terms_and_conditions: z.string().optional(),
  refund_policy: z.string().optional(),
  shipping_policy: z.string().optional(),
});

export type StaticContent = z.infer<typeof StaticContentSchema>;

/**
 * FAQ Schema (for /api/v1/data/faqs)
 */
export const FAQSchema = z.object({
  id: z.number(),
  question: z.string(),
  answer: z.string(),
});

export type FAQ = z.infer<typeof FAQSchema>;

export interface FAQResponse {
  faqs: FAQ[];
  paginate: {
    per_page: number;
    current_page: number;
    last_page: number;
    total: number;
  };
}
