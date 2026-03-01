"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";

interface FormSectionProps {
  children: React.ReactNode;
}

const FormSection = ({ children }: FormSectionProps) => (
  <div className="max-w-4xl mx-auto py-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    {children}

    {/* Common Buttons */}
    <div className="flex items-center gap-4 pt-4 border-t border-(--border)">
      <button className="px-10 py-4 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all shadow-lg shadow-[#2D264B]/20 active:scale-95">
        Save Changes
      </button>
      <button className="px-10 py-4 rounded-xl border border-[#2D264B] text-[#2D264B] font-bold hover:bg-(--bg-warm) transition-all active:scale-95">
        Cancel
      </button>
    </div>
  </div>
);

interface InputWrapperProps {
  label: string;
  children: React.ReactNode;
}

const InputWrapper = ({ label, children }: InputWrapperProps) => (
  <div className="flex flex-col gap-3">
    <label className="text-xl font-bold text-[#2D264B]">{label}</label>
    {children}
  </div>
);

export function GeneralSettingsForm() {
  const { t } = useTranslation("profile");
  return (
    <FormSection>
      <InputWrapper label={t("settings.general.fullName")}>
        <input
          type="text"
          defaultValue="Mohamed Nasser Abdallah"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.general.address")}>
        <input
          type="text"
          defaultValue="New Damietta, Almarkazia, 22 st university"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.general.headline")}>
        <input
          type="text"
          defaultValue="UI UX Designer"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.general.phoneNumber")}>
        <div className="flex gap-4">
          <div className="w-24 h-16 flex items-center justify-center bg-(--bg-warm) rounded-xl border border-(--border) text-lg font-bold text-(--text-d2)">
            +20
          </div>
          <input
            type="tel"
            defaultValue="01023567149"
            className="flex-1 h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
          />
        </div>
      </InputWrapper>

      <InputWrapper label={t("settings.general.description")}>
        <textarea
          placeholder={t("settings.general.descriptionPlaceholder")}
          className="w-full h-48 p-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium resize-none"
        />
      </InputWrapper>
    </FormSection>
  );
}

export function EmailSettingsForm() {
  const { t } = useTranslation("profile");
  return (
    <FormSection>
      <InputWrapper label={t("settings.email.current")}>
        <input
          type="email"
          defaultValue="jonas_kahnwald@gmail.com"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.email.new")}>
        <input
          type="email"
          defaultValue="Muhmed_kahnwald@gmail.com"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.email.password")}>
        <input
          type="password"
          placeholder="••••••••"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>
    </FormSection>
  );
}

export function PasswordSettingsForm() {
  const { t } = useTranslation("profile");
  return (
    <FormSection>
      <InputWrapper label={t("settings.password.old")}>
        <input
          type="text"
          defaultValue="12345678#mn"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.password.new")}>
        <input
          type="password"
          placeholder="••••••••"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>

      <InputWrapper label={t("settings.password.confirm")}>
        <input
          type="password"
          placeholder="••••••••"
          className="w-full h-16 px-6 rounded-xl border border-(--border) focus:outline-none focus:border-(--primary) transition-colors text-lg font-medium"
        />
      </InputWrapper>
    </FormSection>
  );
}
