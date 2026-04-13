import { z } from "zod";

export const instructorSchema = z.object({
  id: z.number(),
  title: z.string().nullable(),
  email: z.string().email(),
  name: z.string(),
  phone_key: z.string().nullable(),
  phone: z.string().nullable(),
  full_phone: z.string().optional(),
  image: z.string().url().nullable(),
  courses_count: z.number().optional(),
  enrollments_count: z.number().optional(),
  ratings: z.number().optional(),
  courses: z.array(z.any()).optional(),
});

export type Instructor = z.infer<typeof instructorSchema>;
