"use client";

import React, { useEffect, ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "./index";

interface I18nProviderProps {
  children: ReactNode;
  locale: string;
}

/**
 * Syncs the locale from Next.js with i18next instance.
 */
export const I18nProvider = ({ children, locale }: I18nProviderProps) => {
  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
