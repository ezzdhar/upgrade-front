/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import Image from "next/image";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "@/core/i18n/hooks";
import { useVerifyCode } from "./hooks/useAuth";
import { createVerifyCodeSchema, VerifyCodeInput } from "./models/auth.schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface OTPVerificationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  onSuccess?: () => void;
}

export function OTPVerificationModal({
  open,
  onOpenChange,
  email,
  onSuccess,
}: OTPVerificationModalProps) {
  const { t } = useTranslation("common");
  const { mutate: verifyCode, isPending: isLoading } = useVerifyCode();

  const verifySchema = React.useMemo(() => createVerifyCodeSchema(t), [t]);

  const {
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<VerifyCodeInput>({
    resolver: zodResolver(verifySchema as any),
    defaultValues: {
      email,
      verification_code: "",
    },
  });

  // Update email in form if prop changes
  React.useEffect(() => {
    setValue("email", email);
  }, [email, setValue]);

  const onSubmit: SubmitHandler<VerifyCodeInput> = (data) => {
    verifyCode(data, {
      onSuccess: () => {
        onOpenChange(false);
        onSuccess?.();
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent isClosed className="w-full max-w-[500px] p-8">
        <div className="flex flex-col items-center">
          {/* Illustration */}
          <div className="mb-6 h-[180px] flex items-center justify-center">
            <Image
              src="/images/forget-password.svg"
              alt="Verification"
              width={240}
              height={180}
              className="h-auto w-full object-contain"
              priority
            />
          </div>

          {/* Header */}
          <DialogHeader className="mb-8 text-center w-full">
            <DialogTitle className="text-[#41337A] text-4xl font-bold">
              {t("auth.checkGmail")}
            </DialogTitle>
            <div className="mt-4 text-center">
              <p className="text-sm text-neutral-600 font-bold">
                {t("auth.otpSentTo")}{" "}
                <span className="font-bold underline text-[#41337A]">
                  {email}
                </span>
              </p>
            </div>
          </DialogHeader>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="w-full flex flex-col items-center gap-8"
          >
            <div className="flex flex-col items-center gap-2">
              <Controller
                control={control}
                name="verification_code"
                render={({ field }) => (
                  <InputOTP
                    maxLength={6}
                    value={field.value}
                    onChange={field.onChange}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      {/* <InputOTPSlot index={4} /> */}
                      {/* <InputOTPSlot index={5} /> */}
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />
              {errors.verification_code && (
                <p className="text-xs text-destructive font-medium">
                  {errors.verification_code.message}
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
        </div>
      </DialogContent>
    </Dialog>
  );
}
