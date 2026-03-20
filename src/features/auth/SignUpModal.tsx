/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "@/core/i18n/hooks";
import { useRegister } from "./hooks/useAuth";
import { createRegisterSchema, RegisterInput } from "./models/auth.schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { FormInput } from "@/components/ui/form-input";
import { Button } from "@/components/ui/button";

// ─────────────────────────────────────────────────────────────────────────────

interface SignUpModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Switch to the login modal */
  onLoginClick?: () => void;
  /** Triggered when registration is successful */
  onSuccess?: (email: string) => void;
}

// ─────────────────────────────────────────────────────────────────────────────

export function SignUpModal({
  open,
  onOpenChange,
  onLoginClick,
  onSuccess,
}: SignUpModalProps) {
  const { t } = useTranslation("common");
  const { mutate: registerUser, isPending: isLoading } = useRegister();

  const registerSchema = React.useMemo(() => createRegisterSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema as any),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      phone_key: "+20",
      phone: "",
      terms_accepted: false,
    },
  });

  const onSubmit: SubmitHandler<RegisterInput> = (data) => {
    registerUser(data, {
      onSuccess: () => {
        onOpenChange(false);
        onSuccess?.(data.email);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent isClosed className="w-full max-w-[500px] p-8">
        {/* ── Header ───────────────────────────────────────── */}
        <DialogHeader className="mb-6">
          <DialogTitle className="text-[#41337A] text-3xl font-bold">
            {t("auth.signUpTitle")}
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {t("auth.signUpDescription")}
          </DialogDescription>
        </DialogHeader>

        {/* ── Form ─────────────────────────────────────────── */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4"
        >
          {/* Name */}
          <FormInput<RegisterInput>
            id="name"
            label={t("auth.nameLabel")}
            placeholder={t("auth.namePlaceholder")}
            register={register}
            errors={errors}
            required
            autoComplete="name"
          />

          {/* Email */}
          <FormInput<RegisterInput>
            id="email"
            label={t("auth.emailLabel")}
            type="email"
            placeholder={t("auth.emailPlaceholder")}
            register={register}
            errors={errors}
            required
            autoComplete="email"
          />

          {/* Phone */}
          <div className="flex gap-2">
            <div className="w-24">
              <FormInput<RegisterInput>
                id="phone_key"
                label={t("auth.phoneLabel")}
                placeholder="+20"
                register={register}
                errors={errors}
                readOnly
                disabled
              />
            </div>
            <div className="flex-1">
              <FormInput<RegisterInput>
                id="phone"
                label="&nbsp;"
                placeholder={t("auth.phonePlaceholder")}
                register={register}
                errors={errors}
                required
                autoComplete="tel"
              />
            </div>
          </div>

          {/* Password */}
          <FormInput<RegisterInput>
            id="password"
            label={t("auth.passwordLabel")}
            type="password"
            placeholder={t("auth.passwordPlaceholder")}
            register={register}
            errors={errors}
            required
            autoComplete="new-password"
          />

          {/* Confirm Password */}
          <FormInput<RegisterInput>
            id="password_confirmation"
            label={t("auth.confirmPasswordLabel")}
            type="password"
            placeholder={t("auth.confirmPasswordPlaceholder")}
            register={register}
            errors={errors}
            required
            autoComplete="new-password"
          />

          {/* Terms & Conditions Checkbox */}
          <div className="flex flex-col gap-1">
            <label className="flex items-start gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("terms_accepted")}
                className="mt-1 size-4 rounded border-input accent-primary cursor-pointer"
              />
              <span className="text-sm text-foreground">
                {t("auth.agreeTerms")}{" "}
                <button
                  type="button"
                  className="text-[#41337A] font-semibold hover:underline"
                >
                  {t("auth.termsLink")}
                </button>{" "}
                {t("auth.and")}{" "}
                <button
                  type="button"
                  className="text-[#41337A] font-semibold hover:underline"
                >
                  {t("auth.privacyLink")}
                </button>
              </span>
            </label>
            {errors.terms_accepted && (
              <p className="text-xs text-destructive" role="alert">
                {errors.terms_accepted.message}
              </p>
            )}
          </div>

          {/* Register Button */}
          <Button
            type="submit"
            size="lg"
            isLoading={isLoading}
            className="w-full bg-[#41337A] hover:bg-[#342962] text-white font-semibold h-12 rounded-lg mt-2"
          >
            {t("auth.register")}
          </Button>
        </form>

        {/* ── Login Link ──────────────────────────────────── */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {t("auth.alreadyHaveAccount")}{" "}
          <button
            type="button"
            onClick={onLoginClick}
            className="font-semibold text-[#41337A] underline-offset-2 hover:underline transition-colors"
          >
            {t("auth.login")}
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
