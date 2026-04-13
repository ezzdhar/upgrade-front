"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "@/core/i18n/hooks";
import {
  useProfile,
  useUpdateProfile,
  useUpdatePassword,
} from "../hooks/useProfile";
import {
  updateProfileSchema,
  UpdateProfileInput,
  createUpdatePasswordSchema,
  UpdatePasswordInput,
} from "../models/profile.schema";
import { cn } from "@/core/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

// ─────────────────────────────────────────────────────────────────────────────
// Shared UI
// ─────────────────────────────────────────────────────────────────────────────

interface FormSectionProps {
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  isLoading?: boolean;
  saveLabel: string;
  cancelLabel: string;
}

const FormSection = ({
  children,
  onSubmit,
  isLoading,
  saveLabel,
  cancelLabel,
}: FormSectionProps) => (
  <form
    onSubmit={onSubmit}
    className="max-w-4xl mx-auto py-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
  >
    {children}

    <div className="flex items-center gap-4 pt-4 border-t border-(--border)">
      <button
        type="submit"
        disabled={isLoading}
        className="px-10 py-4 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all shadow-lg shadow-[#2D264B]/20 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "..." : saveLabel}
      </button>
      <button
        type="button"
        className="px-10 py-4 rounded-xl border border-[#2D264B] text-[#2D264B] font-bold hover:bg-(--bg-warm) transition-all active:scale-95"
      >
        {cancelLabel}
      </button>
    </div>
  </form>
);

interface InputWrapperProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

const InputWrapper = ({ label, error, children }: InputWrapperProps) => (
  <div className="flex flex-col gap-3">
    <label className="text-xl font-bold text-[#2D264B]">{label}</label>
    {children}
    {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
  </div>
);

const inputClass =
  "w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium";

// ─────────────────────────────────────────────────────────────────────────────
// General Settings Form
// ─────────────────────────────────────────────────────────────────────────────

export function GeneralSettingsForm() {
  const { t } = useTranslation("profile");
  const { data: user } = useProfile();
  const { mutate: updateProfile, isPending: isLoading } = useUpdateProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProfileInput>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(updateProfileSchema as any),
    values: {
      name: user?.name ?? "",
      phone: user?.phone ?? "",
    },
  });

  const onSubmit: SubmitHandler<UpdateProfileInput> = (data) => {
    updateProfile(data);
  };

  return (
    <FormSection
      onSubmit={handleSubmit(onSubmit)}
      isLoading={isLoading}
      saveLabel={t("settings.actions.save")}
      cancelLabel={t("settings.actions.cancel")}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InputWrapper
          label={t("settings.general.fullName")}
          error={errors.name?.message}
        >
          {isLoading ? (
            <Skeleton className={inputClass} />
          ) : (
            <input type="text" className={inputClass} {...register("name")} />
          )}
        </InputWrapper>

        <InputWrapper
          label={t("settings.general.phoneNumber")}
          error={errors.phone?.message}
        >
          {isLoading ? (
            <Skeleton className={inputClass} />
          ) : (
            <input type="text" className={inputClass} {...register("phone")} />
          )}
        </InputWrapper>
      </div>
    </FormSection>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Email Settings Form
// ─────────────────────────────────────────────────────────────────────────────

export function EmailSettingsForm() {
  const { t } = useTranslation("profile");
  const { data: user, isLoading } = useProfile();

  return (
    <FormSection
      onSubmit={(e) => e.preventDefault()}
      saveLabel={t("settings.actions.save")}
      cancelLabel={t("settings.actions.cancel")}
    >
      <div className="space-y-8">
        <InputWrapper label={t("settings.email.current")}>
          {isLoading ? (
            <Skeleton className={inputClass} />
          ) : (
            <input
              type="email"
              value={user?.email ?? ""}
              readOnly
              className={`${inputClass} bg-[#F6F5FF] cursor-not-allowed opacity-70`}
            />
          )}
        </InputWrapper>

        <InputWrapper label={t("settings.email.new")}>
          <input
            type="email"
            placeholder="example@gmail.com"
            className={inputClass}
          />
        </InputWrapper>

        <InputWrapper label={t("settings.email.password")}>
          <input
            type="password"
            className={inputClass}
            placeholder="********"
          />
        </InputWrapper>
      </div>
    </FormSection>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Password Settings Form
// ─────────────────────────────────────────────────────────────────────────────

export function PasswordSettingsForm() {
  const { t } = useTranslation("profile");
  // We need common t for validation messages
  const { t: tCommon } = useTranslation("common");
  const { mutate: updatePassword, isPending } = useUpdatePassword();

  const passwordSchema = React.useMemo(
    () => createUpdatePasswordSchema(tCommon),
    [tCommon],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdatePasswordInput>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(passwordSchema as any),
  });

  const onSubmit: SubmitHandler<UpdatePasswordInput> = (data) => {
    updatePassword(data, { onSuccess: () => reset() });
  };

  return (
    <FormSection
      onSubmit={handleSubmit(onSubmit)}
      isLoading={isPending}
      saveLabel={t("settings.actions.save")}
      cancelLabel={t("settings.actions.cancel")}
    >
      <InputWrapper
        label={t("settings.password.old")}
        error={errors.old_password?.message}
      >
        <input
          type="password"
          className={inputClass}
          placeholder="12345678#mn"
          {...register("old_password")}
        />
      </InputWrapper>

      <InputWrapper
        label={t("settings.password.new")}
        error={errors.new_password?.message}
      >
        <input
          type="password"
          className={inputClass}
          placeholder="********"
          {...register("new_password")}
        />
      </InputWrapper>

      <InputWrapper
        label={t("settings.password.confirm")}
        error={errors.password_confirmation?.message}
      >
        <input
          type="password"
          className={inputClass}
          placeholder="********"
          {...register("password_confirmation")}
        />
      </InputWrapper>
    </FormSection>
  );
}
