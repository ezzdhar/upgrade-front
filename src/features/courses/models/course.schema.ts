import { z } from "zod";

export const instructorSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
  phone_key: z.string().nullable(),
  phone: z.string().nullable(),
  full_phone: z.string().nullable(),
  image: z.string().url(),
});

export const courseSchema = z.object({
  id: z.number(),
  cover: z.string().url(),
  slug: z.string(),
  name: z.string(),
  rating: z.string(),
  short_description: z.string(),
  what_learn: z.array(z.string()),
  level: z.string(),
  language: z.string(),
  is_popular: z.boolean(),
  is_trending: z.boolean(),
  price_data: z.object({
    price: z.string(),
    instead_of_price: z.string().nullable(),
  }),
  enrollments_count: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  instructor: instructorSchema,
});

export type Course = z.infer<typeof courseSchema>;
export type Instructor = z.infer<typeof instructorSchema>;

export interface CourseFilters {
  per_page?: number | string;
  page?: number | string;
  instructor_id?: string;
  category_id?: string;
  sub_category_id?: string;
  language?: "ar" | "en";
  level?: "beginner" | "intermediate" | "advanced";
  education_stage?: string;
  is_trending?: boolean;
  is_popular?: boolean;
  name?: string;
  universities?: string[];
  format?: "recorded" | "onsite";
}
