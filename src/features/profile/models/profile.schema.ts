import { z } from "zod";

// ─── User Profile Schema (from GET /profile and auth login response) ───────────

export const profileUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  phone_key: z.string().nullable(),
  phone: z.string().nullable(),
  full_phone: z.string().nullable(),
  image: z.string().url().nullable(),
});

// ─── Input Schemas (for mutations) ─────────────────────────────────────────────

/** PUT /api/v1/profile/update */
export const updateProfileSchema = z.object({
  name: z.string().min(2),
  image: z.instanceof(File).optional(),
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
  title: z.string(),
  image: z.string().url().nullable().optional(),
  thumbnail: z.string().url().nullable().optional(),
  instructor_name: z.string().nullable().optional(),
  instructor_image: z.string().url().nullable().optional(),
  completed_videos: z.number().nullable().optional(),
  total_videos: z.number().nullable().optional(),
  rating: z.number().nullable().optional(),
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
