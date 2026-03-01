"use client";

import React from "react";
import Image from "next/image";
import { useForm, SubmitHandler } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";

import { useTranslation } from "@/core/i18n/hooks";
import {
  createForgotPasswordSchema,
  ForgotPasswordFormValues,
  createOTPSchema,
  OTPFormValues,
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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

type Step = "email" | "otp";

// ─────────────────────────────────────────────────────────────────────────────

interface ForgotPasswordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Switch back to login modal */
  onBackToLoginClick?: () => void;
  /** Triggered when OTP is verified successfully */
  onOTPSuccess?: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────

export function ForgotPasswordModal({
  open,
  onOpenChange,
  onBackToLoginClick,
  onOTPSuccess,
}: ForgotPasswordModalProps) {
  const { t } = useTranslation("common");
  const [step, setStep] = React.useState<Step>("email");
  const [email, setEmail] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  // Reset to email step when modal closes
  React.useEffect(() => {
    if (!open) {
      setStep("email");
      setEmail("");
    }
  }, [open]);

  const forgotSchema = React.useMemo(() => createForgotPasswordSchema(t), [t]);
  const otpSchema = React.useMemo(() => createOTPSchema(t), [t]);

  const emailForm = useForm<ForgotPasswordFormValues>({
    resolver: standardSchemaResolver<
      ForgotPasswordFormValues,
      unknown,
      ForgotPasswordFormValues
    >(forgotSchema),
    defaultValues: { email: "" },
  });

  const otpForm = useForm<OTPFormValues>({
    resolver: standardSchemaResolver<OTPFormValues, unknown, OTPFormValues>(
      otpSchema,
    ),
    defaultValues: { otp: "" },
  });

  const onEmailSubmit: SubmitHandler<ForgotPasswordFormValues> = async (
    data,
  ) => {
    setIsLoading(true);
    try {
      // TODO: wire to API
      console.log("Forgot password data:", data);
      await new Promise((r) => setTimeout(r, 1000)); // simulate
      setEmail(data.email);
      setStep("otp");
    } finally {
      setIsLoading(false);
    }
  };

  const onOTPSubmit: SubmitHandler<OTPFormValues> = async (data) => {
    setIsLoading(true);
    try {
      // TODO: wire to API
      console.log("OTP verification data:", data);
      await new Promise((r) => setTimeout(r, 1000)); // simulate
      onOTPSuccess?.();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent isClosed className="w-full max-w-[500px] p-8">
        <div className="flex flex-col items-center">
          {/* ── Illustration ────────────────────────────────── */}
          <div className="mb-6 h-[180px] flex items-center justify-center">
            <Image
              src="/images/forget-password.svg"
              alt="Illustration"
              width={240}
              height={180}
              className="h-auto w-full object-contain"
              priority
            />
          </div>

          {/* ── Header ───────────────────────────────────────── */}
          <DialogHeader className="mb-8 text-center w-full">
            <DialogTitle className="text-[#41337A] text-4xl font-bold">
              {t("auth.forgotPasswordTitle")}
            </DialogTitle>

            {step === "email" ? (
              <DialogDescription className="mt-4 text-sm text-neutral-600 leading-relaxed font-medium">
                {t("auth.forgotPasswordDescription")}
              </DialogDescription>
            ) : (
              <div className="mt-4 text-center">
                <p className="text-lg font-bold text-[#41337A] mb-1">
                  {t("auth.checkGmail")}
                </p>
                <p className="text-sm text-neutral-600 font-bold">
                  {t("auth.otpSentTo")}{" "}
                  <span className="font-bold underline text-[#41337A]">
                    {email}
                  </span>
                </p>
              </div>
            )}
          </DialogHeader>

          {/* ── Steps ───────────────────────────────────────── */}
          {step === "email" ? (
            <form
              onSubmit={emailForm.handleSubmit(onEmailSubmit)}
              noValidate
              className="w-full flex flex-col gap-6"
            >
              <FormInput<ForgotPasswordFormValues>
                id="email"
                label={t("auth.emailLabel")}
                type="email"
                placeholder={t("auth.emailPlaceholder")}
                register={emailForm.register}
                errors={emailForm.formState.errors}
                required
                autoComplete="email"
              />

              <Button
                type="submit"
                size="lg"
                isLoading={isLoading}
                className="w-full bg-[#41337A] hover:bg-[#342962] text-white font-semibold h-12 rounded-lg"
              >
                {t("auth.sendResetEmail")}
              </Button>
            </form>
          ) : (
            <form
              onSubmit={otpForm.handleSubmit(onOTPSubmit)}
              noValidate
              className="w-full flex flex-col items-center gap-8"
            >
              <div className="flex flex-col items-center gap-2">
                <InputOTP
                  maxLength={6}
                  value={otpForm.watch("otp")}
                  onChange={(val) => otpForm.setValue("otp", val)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                {otpForm.formState.errors.otp && (
                  <p className="text-xs text-destructive font-medium">
                    {otpForm.formState.errors.otp.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                isLoading={isLoading}
                className="w-full bg-[#41337A] hover:bg-[#342962] text-white font-semibold h-12 rounded-lg"
              >
                {t("auth.confirmCode")}
              </Button>
            </form>
          )}

          {/* ── Back Link ───────────────────────────────────── */}
          <p className="mt-8 text-center text-sm font-medium text-muted-foreground">
            {t("auth.backToSignIn").split(" ").slice(0, -2).join(" ")}{" "}
            <button
              type="button"
              onClick={onBackToLoginClick}
              className="font-bold text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              {t("auth.login")}
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
