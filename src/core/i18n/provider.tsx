"use client";

import React, { useState, useEffect, ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "./index";

interface I18nProviderProps {
  children: ReactNode;
  locale: string;
}

/**
 * Syncs the locale from Next.js with i18next instance.
 * Shows a cinematic splash screen until the language is ready,
 * ensuring all API calls use the correct language header.
 */
export const I18nProvider = ({ children, locale }: I18nProviderProps) => {
  // Sync locale on server render to prevent hydration mismatch
  if (typeof window === "undefined" && i18n.language !== locale) {
    i18n.changeLanguage(locale);
  }

  // Track whether language has been synced and splash can exit
  const [langReady, setLangReady] = useState(
    // On first render: if i18n is already on the right language, skip splash
    typeof window !== "undefined" ? i18n.language === locale : true,
  );
  const [splashVisible, setSplashVisible] = useState(!langReady);
  const [splashExiting, setSplashExiting] = useState(false);

  useEffect(() => {
    if (i18n.language === locale) {
      // Already correct - dismiss immediately
      setSplashVisible(false);
      setLangReady(true);
      return;
    }

    // Language needs to be changed; show splash and wait
    setSplashVisible(true);
    setSplashExiting(false);
    setLangReady(false);

    i18n.changeLanguage(locale).then(() => {
      setLangReady(true);
      // Small delay to let pulse play at least once before exit
      setTimeout(() => {
        setSplashExiting(true);
        // After exit animation (600ms), fully unmount
        setTimeout(() => setSplashVisible(false), 650);
      }, 700);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return (
    <I18nextProvider i18n={i18n}>
      {/* Cinematic Splash Screen */}
      {splashVisible && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[9999] overflow-hidden pointer-events-none"
          style={{ fontFamily: "var(--font-cairo, sans-serif)" }}
        >
          {/* Left panel */}
          <div
            className="absolute inset-y-0 left-0 w-1/2 bg-[#FAF9F6] transition-transform duration-[650ms] ease-in-out"
            style={{
              transform: splashExiting ? "translateX(-100%)" : "translateX(0)",
            }}
          />
          {/* Right panel */}
          <div
            className="absolute inset-y-0 right-0 w-1/2 bg-[#FAF9F6] transition-transform duration-[650ms] ease-in-out"
            style={{
              transform: splashExiting ? "translateX(100%)" : "translateX(0)",
            }}
          />
          {/* Logo centered over both panels */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 transition-opacity duration-300"
            style={{ opacity: splashExiting ? 0 : 1 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt="Upgrade"
              className="w-48 md:w-60 h-auto animate-pulse"
            />
            <div className="flex gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[var(--primary,#4f46e5)] animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full bg-[var(--primary,#4f46e5)] animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full bg-[var(--primary,#4f46e5)] animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Children render only after language is confirmed ready — prevents wrong-lang API calls */}
      {langReady ? children : <div className="min-h-screen" />}
    </I18nextProvider>
  );
};
