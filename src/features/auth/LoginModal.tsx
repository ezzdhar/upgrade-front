"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";

import { useTranslation } from "@/core/i18n/hooks";
import {
  createLoginSchema,
  LoginFormValues,
} from "@/core/validations/auth.schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { FormInput } from "@/components/ui/form-input";
import { Button } from "@/components/ui/button";
import { FacebookIcon, GoogleIcon } from "@/components/icons";

// ─────────────────────────────────────────────────────────────────────────────

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Switch to the signup modal */
  onSignUpClick?: () => void;
  /** Switch to forgot-password modal */
  onForgotPasswordClick?: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────

export function LoginModal({
  open,
  onOpenChange,
  onSignUpClick,
  onForgotPasswordClick,
}: LoginModalProps) {
  const { t } = useTranslation("common");
  const [isLoading, setIsLoading] = React.useState(false);

  const loginSchema = React.useMemo(() => createLoginSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: standardSchemaResolver<LoginFormValues, unknown, LoginFormValues>(
      loginSchema,
    ),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setIsLoading(true);
    try {
      // TODO: wire to API
      console.log("Login data:", data);
      await new Promise((r) => setTimeout(r, 1500)); // simulate
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent isClosed className="w-full max-w-[500px] p-8">
        {/* ── Header ───────────────────────────────────────── */}
        <DialogHeader className="mb-6">
          <DialogTitle className="text-[#41337A] text-3xl font-bold">
            {t("auth.loginTitle")}
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {t("auth.loginDescription")}
          </DialogDescription>
        </DialogHeader>

        {/* ── Form ─────────────────────────────────────────── */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-5"
        >
          {/* Email */}
          <FormInput<LoginFormValues>
            id="email"
            label={t("auth.emailLabel")}
            type="email"
            placeholder={t("auth.emailPlaceholder")}
            register={register}
            errors={errors}
            required
            autoComplete="email"
          />

          {/* Password */}
          <FormInput<LoginFormValues>
            id="password"
            label={t("auth.passwordLabel")}
            type="password"
            placeholder={t("auth.passwordPlaceholder")}
            register={register}
            errors={errors}
            required
            autoComplete="current-password"
          />

          {/* Remember me + Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="size-4 rounded border-input accent-primary cursor-pointer"
              />
              <span className="text-sm text-foreground">
                {t("auth.rememberMe")}
              </span>
            </label>

            <button
              type="button"
              onClick={onForgotPasswordClick}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t("auth.forgotPassword")}
            </button>
          </div>

          {/* Sign In Button */}
          <Button
            type="submit"
            size="lg"
            isLoading={isLoading}
            className="w-full bg-[#41337A] hover:bg-[#342962] text-white font-semibold h-12 rounded-lg"
          >
            {t("auth.signIn")}
          </Button>
        </form>

        {/* ── Divider ───────────────────────────────────────── */}
        <div className="relative my-4 flex items-center">
          <div className="flex-1 border-t border-border" />
          <span className="mx-4 text-xs text-muted-foreground whitespace-nowrap">
            {t("auth.orLoginWith")}
          </span>
          <div className="flex-1 border-t border-border" />
        </div>

        {/* ── Social Buttons ────────────────────────────────── */}
        <div className="flex flex-col gap-3">
          {/* Facebook */}
          <Button
            type="button"
            className="w-full h-12 bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold rounded-lg gap-3"
            onClick={() => {
              /* TODO: Facebook OAuth */
            }}
          >
            <FacebookIcon className="size-5" />
            {t("auth.signInFacebook")}
          </Button>

          {/* Google */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 font-semibold rounded-lg gap-3 border-input"
            onClick={() => {
              /* TODO: Google OAuth */
            }}
          >
            <GoogleIcon className="size-5" />
            {t("auth.signInGoogle")}
          </Button>
        </div>

        {/* ── Sign Up Link ──────────────────────────────────── */}
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {t("auth.noAccount")}{" "}
          <button
            type="button"
            onClick={onSignUpClick}
            className="font-semibold text-[#41337A] underline-offset-2 hover:underline transition-colors"
          >
            {t("auth.signUpLink")}
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
