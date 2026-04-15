"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { i18nConfig } from "./config";
import resources from "./resources";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    ...i18nConfig,
    resources,
  });

// Detect locale from URL immediately on client to prevent hydration mismatch
if (typeof window !== "undefined") {
  const path = window.location.pathname;
  const locale = path.split("/")[1];
  if (locale === "ar" || locale === "en") {
    i18n.changeLanguage(locale);
  }
}

export default i18n;

export const currentLang = () => i18n.language;
export const isArabic = () => i18n.language.startsWith("ar");
export const isRTL = () => isArabic();
