import { z } from "zod";

// ─── User Profile Schema (from GET /profile and auth login response) ───────────

export const profileUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  phone_key: z.string().nullable(),
  phone: z.string().nullable(),
  full_phone: z.string().nullable(),
  image: z.string().nullable(),
});

// ─── Input Schemas (for mutations) ─────────────────────────────────────────────

export const updateProfileSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional(),
  headline: z.string().optional(),
  description: z.string().optional(),
  address: z.string().optional(),
  image: z.instanceof(File).optional(),
  phone: z.string().optional(),
});

/** PUT /api/v1/profile/update-password */
export const createUpdatePasswordSchema = (t: (key: string) => string) =>
  z
    .object({
      old_password: z
        .string()
        .min(1, { message: t("validation.password.required") })
        .min(8, { message: t("validation.password.minLength") }),
      new_password: z
        .string()
        .min(1, { message: t("validation.password.required") })
        .min(8, { message: t("validation.password.minLength") }),
      password_confirmation: z
        .string()
        .min(1, { message: t("validation.confirmPassword.required") }),
    })
    .refine((d) => d.new_password === d.password_confirmation, {
      message: t("validation.confirmPassword.mismatch"),
      path: ["password_confirmation"],
    });

/** PUT /api/v1/profile/update-language */
export const updateLanguageSchema = z.object({
  lang: z.enum(["ar", "en"]),
});

/** DELETE /api/v1/profile/delete-account */
export const deleteAccountSchema = z.object({
  password: z.string().min(1),
});

// ─── My Courses Schema ──────────────────────────────────────────────────────────

/** Mirrors the Course shape returned by /api/v1/my-courses.
 *  Fields will be tightened once the backend response is confirmed. */
export const myCourseSchema = z.object({
  id: z.number(),
  name: z.string(),
  title: z.string().optional(), // Alias for name
  slug: z.string(),
  cover: z.string().nullable().optional(),
  rating: z.number().nullable().optional(),
  short_description: z.string().nullable().optional(),
  instructor_name: z.string().nullable().optional(), // Alias for instructor.name
  instructor_image: z.string().url().nullable().optional(), // Alias for instructor.image
  level: z.string().nullable().optional(),
  language: z.string().nullable().optional(),
  is_popular: z.boolean().optional(),
  is_trending: z.boolean().optional(),
  is_favorite: z.boolean().optional(),
  is_enrolled: z.boolean().optional(),
  enrollments_count: z.number().optional(),
  category: z.string().nullable().optional(),
  sub_category: z.string().nullable().optional(),
  price_data: z
    .object({
      price: z.number(),
      instead_of_price: z.number().optional(),
      is_free: z.boolean(),
    })
    .optional(),
  instructor: z
    .object({
      id: z.number(),
      name: z.string(),
      image: z.string().nullable(),
      email: z.string().email().optional(),
    })
    .optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
  // Keeping these for potential use in cards that show progress
  completed_videos: z.number().nullable().optional(),
  total_videos: z.number().nullable().optional(),
});

// ─── Types ──────────────────────────────────────────────────────────────────────

export type ProfileUser = z.infer<typeof profileUserSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UpdatePasswordInput = z.infer<
  ReturnType<typeof createUpdatePasswordSchema>
>;
export type UpdateLanguageInput = z.infer<typeof updateLanguageSchema>;
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
export type MyCourse = z.infer<typeof myCourseSchema>;
