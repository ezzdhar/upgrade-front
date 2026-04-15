"use client";

import React from "react";
import Image from "next/image";
import { useForm, SubmitHandler } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { useTranslation } from "@/core/i18n/hooks";
import { ForgotPasswordFormValues } from "@/core/validations/auth.schema";
import {
  createVerifyCodeSchema,
  createSendCodeSchema,
  VerifyCodeInput,
} from "./models/auth.schema";
import { useSendCode, useVerifyCode } from "./hooks/useAuth";
import { Controller } from "react-hook-form";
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
  onOTPSuccess?: (email: string) => void;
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

  const { mutate: sendCode, isPending: isSendingCode } = useSendCode();
  const { mutate: verifyCode, isPending: isVerifyingOTP } = useVerifyCode({
    skipLogin: true,
  });

  const isLoading = isSendingCode || isVerifyingOTP;

  // Reset to email step when modal closes
  React.useEffect(() => {
    if (!open) {
      setStep("email");
      setEmail("");
    }
  }, [open]);

  const forgotSchema = React.useMemo(() => createSendCodeSchema(t), [t]);
  const verifySchema = React.useMemo(() => createVerifyCodeSchema(t), [t]);

  const emailForm = useForm<ForgotPasswordFormValues>({
    resolver: standardSchemaResolver<
      ForgotPasswordFormValues,
      unknown,
      ForgotPasswordFormValues
    >(forgotSchema),
    defaultValues: { email: "" },
  });

  const otpForm = useForm<VerifyCodeInput>({
    resolver: standardSchemaResolver<VerifyCodeInput, unknown, VerifyCodeInput>(
      verifySchema,
    ),
    defaultValues: { email: "", verification_code: "" },
  });

  const onEmailSubmit: SubmitHandler<ForgotPasswordFormValues> = (data) => {
    sendCode(data, {
      onSuccess: () => {
        setEmail(data.email);
        otpForm.setValue("email", data.email);
        setStep("otp");
      },
    });
  };

  const onOTPSubmit: SubmitHandler<VerifyCodeInput> = (data) => {
    verifyCode(data, {
      onSuccess: () => {
        onOTPSuccess?.(email);
      },
    });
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
                <Controller
                  control={otpForm.control}
                  name="verification_code"
                  render={({ field }) => (
                    <InputOTP
                      maxLength={4}
                      value={field.value}
                      onChange={field.onChange}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                      </InputOTPGroup>
                    </InputOTP>
                  )}
                />
                {otpForm.formState.errors.verification_code && (
                  <p className="text-xs text-destructive font-medium">
                    {otpForm.formState.errors.verification_code.message}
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
