import { z } from "zod";

// ─────────────────────────────────────────────────────────────────────────────
// Login Schema Factory
// Accepts a translation function so validation messages can be localized.
// ─────────────────────────────────────────────────────────────────────────────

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
    rememberMe: z.boolean(),
  });

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;

// ─────────────────────────────────────────────────────────────────────────────
// Register Schema Factory
// ─────────────────────────────────────────────────────────────────────────────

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
      confirmPassword: z
        .string()
        .min(1, { message: t("validation.confirmPassword.required") }),
      termsAccepted: z.boolean().refine((val) => val === true, {
        message: t("validation.terms.required"),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.confirmPassword.mismatch"),
      path: ["confirmPassword"],
    });

export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;

// ─────────────────────────────────────────────────────────────────────────────
// Forgot Password Schema Factory
// ─────────────────────────────────────────────────────────────────────────────

export const createForgotPasswordSchema = (t: (key: string) => string) =>
  z.object({
    email: z
      .string()
      .min(1, { message: t("validation.email.required") })
      .email({ message: t("validation.email.invalid") }),
  });

export type ForgotPasswordFormValues = z.infer<
  ReturnType<typeof createForgotPasswordSchema>
>;

// ─────────────────────────────────────────────────────────────────────────────
// OTP Schema Factory
// ─────────────────────────────────────────────────────────────────────────────

export const createOTPSchema = (t: (key: string) => string) =>
  z.object({
    otp: z
      .string()
      .length(6, { message: t("validation.otp.length") })
      .regex(/^\d+$/, { message: t("validation.otp.invalid") }),
  });

export type OTPFormValues = z.infer<ReturnType<typeof createOTPSchema>>;

// ─────────────────────────────────────────────────────────────────────────────
// Reset Password Schema Factory
// ─────────────────────────────────────────────────────────────────────────────

export const createResetPasswordSchema = (t: (key: string) => string) =>
  z
    .object({
      password: z
        .string()
        .min(1, { message: t("validation.password.required") })
        .min(8, { message: t("validation.password.minLength") }),
      confirmPassword: z
        .string()
        .min(1, { message: t("validation.confirmPassword.required") }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.confirmPassword.mismatch"),
      path: ["confirmPassword"],
    });

export type ResetPasswordFormValues = z.infer<
  ReturnType<typeof createResetPasswordSchema>
>;
