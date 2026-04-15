import { z } from "zod";

// --- Input Schema Factories (Localized) ---

export const createLoginSchema = (t: (key: string) => string) =>
  z.object({
    email: z
      .string()
      .min(1, { message: t("validation.email.required") })
      .email({ message: t("validation.email.invalid") }),
    password: z
      .string()
      .min(1, { message: t("validation.password.required") })
      .min(8, { message: t("validation.password.minLength") }),
    rememberMe: z.boolean().default(false),
  });

export const createRegisterSchema = (t: (key: string) => string) =>
  z
    .object({
      name: z
        .string()
        .min(1, { message: t("validation.name.required") })
        .min(2, { message: t("validation.name.minLength") }),
      email: z
        .string()
        .min(1, { message: t("validation.email.required") })
        .email({ message: t("validation.email.invalid") }),
      password: z
        .string()
        .min(1, { message: t("validation.password.required") })
        .min(8, { message: t("validation.password.minLength") }),
      password_confirmation: z
        .string()
        .min(1, { message: t("validation.confirmPassword.required") }),
      phone_key: z.string().default("+20"),
      phone: z
        .string()
        .min(1, { message: t("validation.phone.required") })
        .min(10, { message: t("validation.phone.minLength") }),
      terms_accepted: z.boolean().refine((val) => val === true, {
        message: t("validation.terms.required"),
      }),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: t("validation.confirmPassword.mismatch"),
      path: ["password_confirmation"],
    });

export const createVerifyCodeSchema = (t: (key: string) => string) =>
  z.object({
    verification_code: z
      .string()
      .length(4, { message: t("validation.otp.length") })
      .regex(/^\d+$/, { message: t("validation.otp.invalid") }),
    email: z.string().email({ message: t("validation.email.invalid") }),
  });

export const createSendCodeSchema = (t: (key: string) => string) =>
  z.object({
    email: z
      .string()
      .min(1, { message: t("validation.email.required") })
      .email({ message: t("validation.email.invalid") }),
  });

export const createResetPasswordSchema = (t: (key: string) => string) =>
  z
    .object({
      email: z.string().email({ message: t("validation.email.invalid") }),
      password: z
        .string()
        .min(1, { message: t("validation.password.required") })
        .min(8, { message: t("validation.password.minLength") }),
      password_confirmation: z
        .string()
        .min(1, { message: t("validation.confirmPassword.required") }),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: t("validation.confirmPassword.mismatch"),
      path: ["password_confirmation"],
    });

// --- API Logic Schemas (Responses - Constant) ---

export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string().nullable(),
  email_verified_at: z.string().nullable(),
  avatar: z.string().nullable(),
});

export const authResponseSchema = z
  .object({
    user: userSchema,
    token: z.string().optional(),
    message: z.string().optional(),
  })
  .nullable();

// --- Types ---

export type LoginInput = z.infer<ReturnType<typeof createLoginSchema>>;
export type RegisterInput = z.infer<ReturnType<typeof createRegisterSchema>>;
export type VerifyCodeInput = z.infer<
  ReturnType<typeof createVerifyCodeSchema>
>;
export type SendCodeInput = z.infer<ReturnType<typeof createSendCodeSchema>>;
export type ResetPasswordInput = z.infer<
  ReturnType<typeof createResetPasswordSchema>
>;
export type User = z.infer<typeof userSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

// Deprecated: Old static schemas (for compatibility during refactor if needed)
// Better to remove once UI is updated.
export const loginSchema = createLoginSchema((s) => s);
export const registerSchema = createRegisterSchema((s) => s);
export const verifyCodeSchema = createVerifyCodeSchema((s) => s);
