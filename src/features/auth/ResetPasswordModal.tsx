"use client";

import React from "react";
import Image from "next/image";
import { useForm, SubmitHandler } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { useSearchParams } from "next/navigation";
import { useTranslation } from "@/core/i18n/hooks";
import {
  createResetPasswordSchema,
  ResetPasswordInput,
} from "./models/auth.schema";
import { useResetPassword } from "./hooks/useAuth";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormInput } from "@/components/ui/form-input";
import { Button } from "@/components/ui/button";

// ─────────────────────────────────────────────────────────────────────────────

interface ResetPasswordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Final callback after success to go back to login */
  onLoginClick?: () => void;
}

type Step = "reset" | "success";

// ─────────────────────────────────────────────────────────────────────────────

export function ResetPasswordModal({
  open,
  onOpenChange,
  onLoginClick,
}: ResetPasswordModalProps) {
  const { t } = useTranslation("common");
  const [step, setStep] = React.useState<Step>("reset");
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const { mutate: resetPassword, isPending: isLoading } = useResetPassword();

  // Reset to initial step when modal closes
  React.useEffect(() => {
    if (!open) {
      setStep("reset");
    }
  }, [open]);

  const resetSchema = React.useMemo(() => createResetPasswordSchema(t), [t]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ResetPasswordInput>({
    resolver: standardSchemaResolver<
      ResetPasswordInput,
      unknown,
      ResetPasswordInput
    >(resetSchema),
    defaultValues: {
      password: "",
      password_confirmation: "",
      email: email,
    },
  });

  // Keep email field in sync with URL if it changes while modal is open
  React.useEffect(() => {
    if (email) {
      setValue("email", email);
    }
  }, [email, setValue]);

  const onSubmit: SubmitHandler<ResetPasswordInput> = (data) => {
    resetPassword(data, {
      onSuccess: () => {
        setStep("success");
      },
    });
  };

  const handleFinalLogin = () => {
    onOpenChange(false);
    onLoginClick?.();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent isClosed className="w-full max-w-[500px] p-8">
        <div className="flex flex-col items-center">
          {/* ── Illustration ────────────────────────────────── */}
          <div className="mb-6 h-[220px] flex items-center justify-center">
            <Image
              src={
                step === "success"
                  ? "/images/reset-password.svg"
                  : "/images/forget-password.svg"
              }
              alt="Illustration"
              width={step === "success" ? 300 : 240}
              height={220}
              className="h-auto w-full object-contain"
              priority
            />
          </div>

          {/* ── Header ───────────────────────────────────────── */}
          <DialogHeader className="mb-8 text-center w-full">
            <DialogTitle className="text-[#41337A] text-4xl font-bold">
              {step === "reset"
                ? t("auth.resetPasswordTitle")
                : t("auth.passwordChangedSuccess")}
            </DialogTitle>

            {step === "success" && (
              <p className="mt-4 text-center text-sm text-neutral-600 font-medium">
                {t("auth.pressConfirmToChange")}
              </p>
            )}
          </DialogHeader>

          {/* ── Steps ───────────────────────────────────────── */}
          {step === "reset" ? (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="w-full flex flex-col gap-6"
            >
              <FormInput<ResetPasswordInput>
                id="password"
                label={t("auth.newPasswordLabel")}
                type="password"
                placeholder="••••••••"
                register={register}
                errors={errors}
                required
              />
              <FormInput<ResetPasswordInput>
                id="password_confirmation"
                label={t("auth.retypePasswordLabel")}
                type="password"
                placeholder="••••••••"
                register={register}
                errors={errors}
                required
              />

              <Button
                type="submit"
                size="lg"
                isLoading={isLoading}
                className="w-full bg-[#41337A] hover:bg-[#342962] text-white font-semibold h-12 rounded-lg"
              >
                {t("auth.changePassword")}
              </Button>
            </form>
          ) : (
            <div className="w-full flex flex-col gap-6">
              <Button
                onClick={handleFinalLogin}
                size="lg"
                className="w-full bg-[#41337A] hover:bg-[#342962] text-white font-semibold h-12 rounded-lg"
              >
                {t("auth.loginNow")}
              </Button>
            </div>
          )}

          {/* ── Back Link ───────────────────────────────────── */}
          <p className="mt-8 text-center text-sm font-medium text-muted-foreground">
            {t("auth.backToSignIn").split(" ").slice(0, -2).join(" ")}{" "}
            <button
              type="button"
              onClick={handleFinalLogin}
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
